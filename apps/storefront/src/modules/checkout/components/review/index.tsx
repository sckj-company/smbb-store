"use client"

import { t } from "@lib/i18n/dicionario"
import { useIdioma } from "@lib/i18n/use-idioma"
import { useSearchParams } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

import CheckoutStepHeader from "../checkout-step-header"
import PaymentButton from "../payment-button"

const Review = ({ cart }: { cart: HttpTypes.StoreCart }) => {
  const idioma = useIdioma()
  const searchParams = useSearchParams()

  const isOpen = searchParams.get("step") === "review"

  const paidByGiftcard = !!(
    (cart as unknown as Record<string, unknown>)?.gift_cards && ((cart as unknown as Record<string, unknown>)?.gift_cards as unknown[])?.length > 0 && cart?.total === 0
  )

  const previousStepsCompleted =
    cart.shipping_address &&
    (cart.shipping_methods?.length ?? 0) > 0 &&
    (cart.payment_collection || paidByGiftcard)

  return (
    <div className="surface-card p-5 sm:p-6">
      <CheckoutStepHeader
        step={4}
        title={t(idioma, "revisao")}
        dimmed={!isOpen}
      />
      {isOpen && previousStepsCompleted && (
        <>
          <div className="mb-6 flex w-full items-start gap-x-1">
            <p className="text-sm leading-6 text-grey-60">
              {t(idioma, "revisao_termos")}
            </p>
          </div>
          <PaymentButton
            cart={cart}
            data-testid="submit-order-button"
            label={t(idioma, "fazer_pedido")}
          />
        </>
      )}
    </div>
  )
}

export default Review
