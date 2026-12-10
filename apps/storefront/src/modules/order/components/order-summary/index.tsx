"use client"

import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

type OrderSummaryProps = {
  order: HttpTypes.StoreOrder
}

const OrderSummary = ({ order }: OrderSummaryProps) => {
  const idioma = useIdioma()

  const getAmount = (amount?: number | null) => {
    if (!amount) {
      return convertToLocale({ amount: 0, currency_code: order.currency_code })
    }

    return convertToLocale({
      amount,
      currency_code: order.currency_code,
    })
  }

  const linha = "flex items-center justify-between gap-4 text-sm text-grey-60"

  return (
    <div className="rounded-xl bg-grey-5 p-4">
      <h3 className="text-sm font-semibold text-ink">
        {t(idioma, "resumo_pedido")}
      </h3>

      <div className="mt-3 flex flex-col gap-2">
        <div className={linha}>
          <span>{t(idioma, "subtotal")}</span>
          <span className="font-medium text-ink">
            {getAmount(order.subtotal)}
          </span>
        </div>

        {order.discount_total > 0 && (
          <div className={linha}>
            <span>{t(idioma, "desconto")}</span>
            <span className="font-medium text-brand-700">
              - {getAmount(order.discount_total)}
            </span>
          </div>
        )}

        {order.gift_card_total > 0 && (
          <div className={linha}>
            <span>{t(idioma, "desconto")}</span>
            <span className="font-medium text-brand-700">
              - {getAmount(order.gift_card_total)}
            </span>
          </div>
        )}

        <div className={linha}>
          <span>{t(idioma, "envio")}</span>
          <span className="font-medium text-ink">
            {getAmount(order.shipping_total)}
          </span>
        </div>

        <div className={linha}>
          <span>{t(idioma, "impostos")}</span>
          <span className="font-medium text-ink">
            {getAmount(order.tax_total)}
          </span>
        </div>
      </div>

      <div className="my-3 h-px w-full border-b border-grey-20" />

      <div className="flex items-center justify-between gap-4">
        <span className="text-base font-semibold text-ink">
          {t(idioma, "total")}
        </span>
        <span className="text-lg font-semibold text-brand-700">
          {getAmount(order.total)}
        </span>
      </div>
    </div>
  )
}

export default OrderSummary
