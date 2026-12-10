import { retrieveOrder } from "@lib/data/orders"
import { retrieveCustomer } from "@lib/data/customer"
import OrderDetailsTemplate from "@modules/order/templates/order-details-template"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import { Metadata } from "next"
import { notFound } from "next/navigation"

type Props = {
  params: Promise<{ id: string }>
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  const order = await retrieveOrder(params.id).catch(() => null)
  const idioma = await getIdioma()

  if (!order) {
    return { title: t(idioma, "conta") }
  }

  return {
    title: `${t(idioma, "detalhes_pedido")} #${order.display_id}`,
    description: t(idioma, "detalhes_pedido"),
  }
}

export default async function OrderDetailPage(props: Props) {
  const params = await props.params
  const order = await retrieveOrder(params.id).catch(() => null)
  const customer = await retrieveCustomer().catch(() => null)

  if (!customer) {
    // Anonymous visitors get the login slot from the account layout.
    return null
  }

  if (!order) {
    notFound()
  }

  return <OrderDetailsTemplate order={order} />
}
