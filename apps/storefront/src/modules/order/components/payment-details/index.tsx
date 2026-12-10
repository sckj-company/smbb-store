import { getPaymentInfo, isStripeLike } from "@lib/constants"
import { convertToLocale } from "@lib/util/money"
import { getIdioma } from "@lib/i18n/idioma"
import { localeDe, t } from "@lib/i18n/dicionario"
import { HttpTypes } from "@medusajs/types"

type PaymentDetailsProps = {
  order: HttpTypes.StoreOrder
}

const PaymentDetails = async ({ order }: PaymentDetailsProps) => {
  const idioma = await getIdioma()
  const payment = order.payment_collections?.[0].payments?.[0]

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-ink">
        {t(idioma, "pagamento")}
      </h2>

      {payment && (
        <div className="grid w-full grid-cols-1 gap-4 xsmall:grid-cols-2">
          <div className="rounded-xl bg-grey-5 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-grey-50">
              {t(idioma, "metodo_pagamento")}
            </p>
            <p
              className="mt-2 text-sm font-medium text-ink"
              data-testid="payment-method"
            >
              {getPaymentInfo(payment.provider_id)?.title || payment.provider_id}
            </p>
          </div>

          <div className="rounded-xl bg-grey-5 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-grey-50">
              {t(idioma, "detalhes_pagamento")}
            </p>
            <div className="mt-2 flex items-center gap-2 text-sm text-grey-60">
              {getPaymentInfo(payment.provider_id)?.icon}
              <span data-testid="payment-amount">
                {isStripeLike(payment.provider_id) &&
                payment.data?.card_last4
                  ? `**** **** **** ${payment.data.card_last4}`
                  : `${convertToLocale({
                      amount: payment.amount,
                      currency_code: order.currency_code,
                    })} ${t(idioma, "pago_em")} ${new Date(
                      payment.created_at ?? ""
                    ).toLocaleString(localeDe(idioma))}`}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PaymentDetails
