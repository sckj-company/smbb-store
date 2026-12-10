"use client"

import { ArrowLeft } from "lucide-react"
import { HttpTypes } from "@medusajs/types"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OrderDetails from "@modules/order/components/order-details"
import OrderSummary from "@modules/order/components/order-summary"
import ShippingDetails from "@modules/order/components/shipping-details"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"
import React from "react"

type OrderDetailsTemplateProps = {
  order: HttpTypes.StoreOrder
}

const OrderDetailsTemplate: React.FC<OrderDetailsTemplateProps> = ({
  order,
}) => {
  const idioma = useIdioma()

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-ink sm:text-2xl">
            {t(idioma, "detalhes_pedido")}
          </h1>
          <p className="mt-1 text-sm text-grey-60">
            {t(idioma, "numero_pedido")} #{order.display_id}
          </p>
        </div>

        <LocalizedClientLink
          href="/account/orders"
          className="inline-flex items-center gap-2 rounded-full border border-grey-20 px-4 py-2 text-sm font-medium text-grey-60 transition-colors hover:border-brand-200 hover:text-brand-700 focus-brand"
          data-testid="back-to-overview-button"
        >
          <ArrowLeft size={15} aria-hidden />
          {t(idioma, "voltar_resumo")}
        </LocalizedClientLink>
      </div>

      <div className="surface-card divide-y divide-grey-10" data-testid="order-details-container">
        <div className="p-5 sm:p-6">
          <OrderDetails order={order} showStatus />
        </div>

        <div className="p-5 sm:p-6">
          <h2 className="mb-1 text-lg font-semibold text-ink">
            {t(idioma, "resumo_pedido")}
          </h2>
          <Items order={order} />
        </div>

        <div className="p-5 sm:p-6">
          <ShippingDetails order={order} />
        </div>

        <div className="p-5 sm:p-6">
          <OrderSummary order={order} />
        </div>

        <div className="p-5 sm:p-6">
          <Help />
        </div>
      </div>
    </div>
  )
}

export default OrderDetailsTemplate
