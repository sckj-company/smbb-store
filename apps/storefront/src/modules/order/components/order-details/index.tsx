"use client"

import { HttpTypes } from "@medusajs/types"

import {
  localeDe,
  t,
  tEstadoEncomenda,
} from "@lib/i18n/dicionario"
import { useIdioma } from "@lib/i18n/use-idioma"

type OrderDetailsProps = {
  order: HttpTypes.StoreOrder
  showStatus?: boolean
}

const OrderDetails = ({ order, showStatus }: OrderDetailsProps) => {
  const idioma = useIdioma()
  const data = new Date(order.created_at).toLocaleDateString(localeDe(idioma), {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm leading-6 text-grey-60">
        {t(idioma, "confirmacao_email")}{" "}
        <span
          className="font-semibold text-ink"
          data-testid="order-email"
        >
          {order.email}
        </span>
        .
      </p>

      <dl className="grid gap-3 text-sm xsmall:grid-cols-2">
        <div className="rounded-xl bg-grey-5 px-4 py-3">
          <dt className="text-xs font-semibold uppercase tracking-wide text-grey-50">
            {t(idioma, "data_pedido")}
          </dt>
          <dd className="mt-1 font-medium text-ink" data-testid="order-date">
            {data}
          </dd>
        </div>
        <div className="rounded-xl bg-grey-5 px-4 py-3">
          <dt className="text-xs font-semibold uppercase tracking-wide text-grey-50">
            {t(idioma, "numero_pedido")}
          </dt>
          <dd className="mt-1 font-medium text-brand-700" data-testid="order-id">
            #{order.display_id}
          </dd>
        </div>
      </dl>

      {showStatus && (
        <div className="flex flex-wrap gap-3 text-xs">
          <span className="inline-flex items-center gap-2 rounded-full border border-grey-20 px-3 py-1.5 font-medium text-grey-60">
            {t(idioma, "estado_pedido")}:
            <span className="font-semibold text-ink" data-testid="order-status">
              {tEstadoEncomenda(idioma, order.fulfillment_status)}
            </span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-grey-20 px-3 py-1.5 font-medium text-grey-60">
            {t(idioma, "estado_pagamento")}:
            <span
              className="font-semibold text-ink"
              data-testid="order-payment-status"
            >
              {tEstadoEncomenda(idioma, order.payment_status)}
            </span>
          </span>
        </div>
      )}
    </div>
  )
}

export default OrderDetails
