"use client"

import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

type ShippingDetailsProps = {
  order: HttpTypes.StoreOrder
}

const ShippingDetails = ({ order }: ShippingDetailsProps) => {
  const idioma = useIdioma()

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-ink">
        {t(idioma, "entrega")}
      </h2>

      <div className="grid grid-cols-1 gap-4 xsmall:grid-cols-3">
        <div className="rounded-xl bg-grey-5 p-4" data-testid="shipping-address-summary">
          <p className="text-xs font-semibold uppercase tracking-wide text-grey-50">
            {t(idioma, "morada_envio")}
          </p>
          <p className="mt-2 text-sm font-medium text-ink">
            {order.shipping_address?.first_name}{" "}
            {order.shipping_address?.last_name}
          </p>
          <p className="mt-1 text-sm leading-6 text-grey-60">
            {order.shipping_address?.address_1}{" "}
            {order.shipping_address?.address_2}
            <br />
            {order.shipping_address?.postal_code}{" "}
            {order.shipping_address?.city}
            <br />
            {order.shipping_address?.country_code?.toUpperCase()}
          </p>
        </div>

        <div className="rounded-xl bg-grey-5 p-4" data-testid="shipping-contact-summary">
          <p className="text-xs font-semibold uppercase tracking-wide text-grey-50">
            {t(idioma, "contacto")}
          </p>
          <p className="mt-2 text-sm font-medium text-ink">
            {order.shipping_address?.phone || "—"}
          </p>
          <p className="mt-1 break-all text-sm text-grey-60">{order.email}</p>
        </div>

        <div className="rounded-xl bg-grey-5 p-4" data-testid="shipping-method-summary">
          <p className="text-xs font-semibold uppercase tracking-wide text-grey-50">
            {t(idioma, "metodo")}
          </p>
          <p className="mt-2 text-sm font-medium text-ink">
            {(order.shipping_methods?.[0] as { name?: string })?.name}
          </p>
          <p className="mt-1 text-sm text-grey-60">
            {convertToLocale({
              amount: order.shipping_methods?.[0]?.total ?? 0,
              currency_code: order.currency_code,
            })}
          </p>
        </div>
      </div>
    </div>
  )
}

export default ShippingDetails
