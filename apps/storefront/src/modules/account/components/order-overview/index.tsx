"use client"

import { PackageOpen } from "lucide-react"

import OrderCard from "../order-card"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

const OrderOverview = ({ orders }: { orders: HttpTypes.StoreOrder[] }) => {
  const idioma = useIdioma()

  if (orders?.length) {
    return (
      <div className="flex w-full flex-col gap-4">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    )
  }

  return (
    <div
      className="surface-card flex w-full flex-col items-center gap-3 px-6 py-12 text-center"
      data-testid="no-orders-container"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-700">
        <PackageOpen size={26} aria-hidden />
      </span>
      <h2 className="text-lg font-semibold text-ink">
        {t(idioma, "nenhum_pedido_titulo")}
      </h2>
      <p className="max-w-sm text-sm leading-6 text-grey-60">
        {t(idioma, "nenhum_pedido_texto")}
      </p>
      <LocalizedClientLink
        href="/catalogo"
        className="btn-primary mt-2"
        data-testid="continue-shopping-button"
      >
        {t(idioma, "continuar_a_comprar")}
      </LocalizedClientLink>
    </div>
  )
}

export default OrderOverview
