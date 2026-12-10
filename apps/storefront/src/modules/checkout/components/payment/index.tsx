"use client"
import { RadioGroup } from "@headlessui/react"
import { getPaymentInfo, isStripeLike } from "@lib/constants"
import { initiatePaymentSession } from "@lib/data/cart"
import { t } from "@lib/i18n/dicionario"
import { useIdioma } from "@lib/i18n/use-idioma"
import { CreditCard } from "@medusajs/icons"
import ErrorMessage from "@modules/checkout/components/error-message"
import PaymentContainer, {
  StripePaymentContainer,
} from "@modules/checkout/components/payment-container"
import { Button, Container } from "@modules/common/components/ui"
import { HttpTypes } from "@medusajs/types"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useState } from "react"
import CheckoutStepHeader from "../checkout-step-header"

const Payment = ({
  cart,
  availablePaymentMethods,
}: {
  cart: HttpTypes.StoreCart
  availablePaymentMethods: { id: string }[]
}) => {
  const idioma = useIdioma()

  const activeSession = cart.payment_collection?.payment_sessions?.find(
    (paymentSession) => paymentSession.status === "pending"
  )

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [paymentComplete, setPaymentComplete] = useState(false)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(
    activeSession?.provider_id ?? ""
  )

  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const isOpen = searchParams.get("step") === "payment"

  const setPaymentMethod = async (method: string) => {
    setError(null)
    setSelectedPaymentMethod(method)
    if (isStripeLike(method)) {
      await initiatePaymentSession(cart, {
        provider_id: method,
      })
    }
  }

  const paidByGiftcard = !!(
    (cart as unknown as Record<string, unknown>)?.gift_cards && ((cart as unknown as Record<string, unknown>)?.gift_cards as unknown[])?.length > 0 && cart?.total === 0
  )

  const paymentReady =
    (activeSession && (cart?.shipping_methods?.length ?? 0) !== 0) || paidByGiftcard

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams)
      params.set(name, value)

      return params.toString()
    },
    [searchParams]
  )

  const handleEdit = () => {
    router.push(pathname + "?" + createQueryString("step", "payment"), {
      scroll: false,
    })
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    try {
      const shouldInputPaymentDetails =
        isStripeLike(selectedPaymentMethod) && !activeSession

      const checkActiveSession =
        activeSession?.provider_id === selectedPaymentMethod

      if (!checkActiveSession) {
        await initiatePaymentSession(cart, {
          provider_id: selectedPaymentMethod,
        })
      }

      if (!shouldInputPaymentDetails) {
        return router.push(
          pathname + "?" + createQueryString("step", "review"),
          {
            scroll: false,
          }
        )
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    setError(null)
  }, [isOpen])

  const disabled = !isOpen && !paymentReady

  return (
    <div className="surface-card p-5 sm:p-6">
      <CheckoutStepHeader
        step={3}
        title={t(idioma, "pagamento")}
        complete={!isOpen && paymentReady}
        dimmed={disabled}
        onEdit={!isOpen && paymentReady ? handleEdit : undefined}
        editLabel={t(idioma, "editar")}
        editTestId="edit-payment-button"
      />

      <div>
        <div className={isOpen ? "block" : "hidden"}>
          {!paidByGiftcard && availablePaymentMethods?.length && (
            <>
              <RadioGroup
                value={selectedPaymentMethod}
                onChange={(value: string) => setPaymentMethod(value)}
              >
                {availablePaymentMethods.map((paymentMethod) => (
                  <div key={paymentMethod.id}>
                    {isStripeLike(paymentMethod.id) ? (
                      <StripePaymentContainer
                        paymentProviderId={paymentMethod.id}
                        selectedPaymentOptionId={selectedPaymentMethod}
                        setError={setError}
                        setPaymentComplete={setPaymentComplete}
                      />
                    ) : (
                      <PaymentContainer
                        paymentProviderId={paymentMethod.id}
                        selectedPaymentOptionId={selectedPaymentMethod}
                      />
                    )}
                  </div>
                ))}
              </RadioGroup>
            </>
          )}

          {paidByGiftcard && (
            <div className="flex w-full flex-col gap-1 text-sm">
              <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                {t(idioma, "metodo_pagamento")}
              </span>
              <span
                className="text-grey-60"
                data-testid="payment-method-summary"
              >
                {t(idioma, "cartao_oferta")}
              </span>
            </div>
          )}

          <ErrorMessage
            error={error}
            data-testid="payment-method-error-message"
          />

          <Button
            size="large"
            className="mt-6 w-full sm:w-auto"
            onClick={handleSubmit}
            isLoading={isLoading}
            disabled={
              (isStripeLike(selectedPaymentMethod) && !paymentComplete) ||
              (!selectedPaymentMethod && !paidByGiftcard)
            }
            data-testid="submit-payment-button"
          >
            {!activeSession && isStripeLike(selectedPaymentMethod)
              ? t(idioma, "introduzir_detalhes_pagamento")
              : t(idioma, "continuar_revisao")}
          </Button>
        </div>

        <div className={isOpen ? "hidden" : "block"}>
          {cart && paymentReady && activeSession ? (
            <div className="grid w-full grid-cols-1 gap-6 text-sm small:grid-cols-2">
              <div className="flex w-full flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                  {t(idioma, "metodo_pagamento")}
                </span>
                <span
                  className="text-grey-60"
                  data-testid="payment-method-summary"
                >
                  {getPaymentInfo(activeSession?.provider_id)?.title ||
                    activeSession?.provider_id}
                </span>
              </div>
              <div className="flex w-full flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                  {t(idioma, "detalhes_pagamento")}
                </span>
                <div
                  className="flex items-center gap-2 text-grey-60"
                  data-testid="payment-details-summary"
                >
                  <Container className="flex h-8 w-fit items-center border-grey-20 bg-grey-5 p-1.5 shadow-none">
                    {getPaymentInfo(selectedPaymentMethod)?.icon || (
                      <CreditCard />
                    )}
                  </Container>
                  <span>{t(idioma, "outro_passo_pagamento")}</span>
                </div>
              </div>
            </div>
          ) : paidByGiftcard ? (
            <div className="flex w-full flex-col gap-1 text-sm">
              <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                {t(idioma, "metodo_pagamento")}
              </span>
              <span
                className="text-grey-60"
                data-testid="payment-method-summary"
              >
                {t(idioma, "cartao_oferta")}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default Payment
