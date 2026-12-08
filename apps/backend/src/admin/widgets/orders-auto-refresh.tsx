import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { useQueryClient } from "@tanstack/react-query"
import { useEffect, useRef } from "react"

const INTERVALO_MS = 10000

const OrdersAutoRefresh = () => {
  const queryClient = useQueryClient()
  const ultimoId = useRef<string | null>(null)

  useEffect(() => {
    let ativo = true

    async function verificar() {
      try {
        const res = await fetch(
          "/admin/orders?limit=1&order=-created_at&fields=id",
          { credentials: "include" }
        )
        if (!res.ok || !ativo) return

        const data = await res.json()
        const id: string | undefined = data.orders?.[0]?.id
        if (!id) return

        if (ultimoId.current === null) {
          ultimoId.current = id
          return
        }

        if (id !== ultimoId.current) {
          ultimoId.current = id
          queryClient.invalidateQueries({ queryKey: ["orders"] })
        }
      } catch {
        // sem ligação: tenta outra vez no próximo ciclo
      }
    }

    verificar()
    const timer = setInterval(verificar, INTERVALO_MS)

    return () => {
      ativo = false
      clearInterval(timer)
    }
  }, [queryClient])

  return null
}

export const config = defineWidgetConfig({
  zone: "order.list.before",
})

export default OrdersAutoRefresh