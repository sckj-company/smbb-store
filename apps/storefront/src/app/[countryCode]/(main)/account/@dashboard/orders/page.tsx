import { Metadata } from "next"

import OrderOverview from "@modules/account/components/order-overview"
import { listOrders } from "@lib/data/orders"
import TransferRequestForm from "@modules/account/components/transfer-request-form"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()

  return {
    title: t(idioma, "conta_pedidos_titulo"),
    description: t(idioma, "conta_pedidos_texto"),
  }
}

export default async function Orders() {
  const orders = await listOrders()
  const idioma = await getIdioma()

  if (!orders) {
    // Anonymous visitors get the login slot from the account layout.
    return null
  }

  return (
    <div className="w-full" data-testid="orders-page-wrapper">
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-ink sm:text-2xl">
          {t(idioma, "conta_pedidos_titulo")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-grey-60">
          {t(idioma, "conta_pedidos_texto")}
        </p>
      </div>

      <OrderOverview orders={orders} />

      <div className="mt-8 border-t border-grey-10 pt-8">
        <TransferRequestForm />
      </div>
    </div>
  )
}
