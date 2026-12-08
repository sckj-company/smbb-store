import type { SubscriberArgs, SubscriberConfig } from "@medusajs/framework"
import {
  ContainerRegistrationKeys,
  Modules,
} from "@medusajs/framework/utils"
import { dinheiro } from "../utils/fatura-pdf"

export default async function orderPlacedHandler({
  event: { data },
  container,
}: SubscriberArgs<{ id: string }>) {
  console.log("[order-placed] 1) subscriber recebeu:", data.id)

  try {
    const query = container.resolve(ContainerRegistrationKeys.QUERY)
    const { data: orders } = await query.graph({
      entity: "order",
      fields: [
        "id",
        "display_id",
        "total",
        "currency_code",
        "shipping_address.*",
      ],
      filters: { id: data.id },
    })

    const o: any = orders[0]
    if (!o) {
      console.log("[order-placed] pedido não encontrado")
      return
    }
    console.log("[order-placed] 2) pedido lido:", o.display_id)

    const nome = [
      o.shipping_address?.first_name,
      o.shipping_address?.last_name === "-" ? "" : o.shipping_address?.last_name,
    ]
      .filter(Boolean)
      .join(" ")

    const notificacoes = container.resolve(Modules.NOTIFICATION)
    await notificacoes.createNotifications({
      to: "",
      channel: "feed",
      template: "admin-ui",
      data: {
        title: "Novo pedido de compra",
        description: `Pedido nº ${o.display_id} • ${nome} • ${
          o.shipping_address?.phone ?? ""
        } • ${dinheiro(Number(o.total ?? 0), o.currency_code)}`,
      },
    })

    console.log("[order-placed] 3) notificação criada com sucesso")
  } catch (e) {
    console.error("[order-placed] ERRO:", (e as Error)?.message ?? e)
  }
}

export const config: SubscriberConfig = {
  event: "order.placed",
}