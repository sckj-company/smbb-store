"use client"

import { setAddresses } from "@lib/data/cart"
import useToggleState from "@lib/hooks/use-toggle-state"
import { t } from "@lib/i18n/dicionario"
import { useIdioma } from "@lib/i18n/use-idioma"
import compareAddresses from "@lib/util/compare-addresses"
import { HttpTypes } from "@medusajs/types"
import Spinner from "@modules/common/icons/spinner"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useActionState } from "react"
import BillingAddress from "../billing_address"
import CheckoutStepHeader from "../checkout-step-header"
import ErrorMessage from "../error-message"
import ShippingAddress from "../shipping-address"
import { SubmitButton } from "../submit-button"

const Addresses = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  const idioma = useIdioma()
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const isOpen = searchParams.get("step") === "address"

  const { state: sameAsBilling, toggle: toggleSameAsBilling } = useToggleState(
    cart?.shipping_address && cart?.billing_address
      ? compareAddresses(cart?.shipping_address, cart?.billing_address)
      : true
  )

  const handleEdit = () => {
    router.push(pathname + "?step=address")
  }

  const [message, formAction] = useActionState(setAddresses, null)

  return (
    <div className="surface-card p-5 sm:p-6">
      <CheckoutStepHeader
        step={1}
        title={t(idioma, "morada_envio")}
        complete={!isOpen && !!cart?.shipping_address}
        onEdit={
          !isOpen && cart?.shipping_address ? handleEdit : undefined
        }
        editLabel={t(idioma, "editar")}
        editTestId="edit-address-button"
      />

      {isOpen ? (
        <form action={formAction}>
          <div className="pb-2">
            <ShippingAddress
              customer={customer}
              checked={sameAsBilling}
              onChange={toggleSameAsBilling}
              cart={cart}
            />

            {!sameAsBilling && (
              <div>
                <h3 className="pb-5 pt-8 text-base font-semibold text-ink">
                  {t(idioma, "morada_faturacao")}
                </h3>
                <BillingAddress cart={cart} />
              </div>
            )}

            <SubmitButton
              className="mt-6 w-full sm:w-auto"
              data-testid="submit-address-button"
            >
              {t(idioma, "continuar_entrega")}
            </SubmitButton>
            <ErrorMessage error={message} data-testid="address-error-message" />
          </div>
        </form>
      ) : (
        <div>
          {cart && cart.shipping_address ? (
            <div className="grid w-full grid-cols-1 gap-6 text-sm text-grey-60 small:grid-cols-3">
              <div
                className="flex w-full flex-col gap-1"
                data-testid="shipping-address-summary"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                  {t(idioma, "morada_envio")}
                </span>
                <span className="font-medium text-ink">
                  {cart.shipping_address.first_name}{" "}
                  {cart.shipping_address.last_name}
                </span>
                <span>
                  {cart.shipping_address.address_1}{" "}
                  {cart.shipping_address.address_2}
                </span>
                <span>
                  {cart.shipping_address.postal_code},{" "}
                  {cart.shipping_address.city}
                </span>
                <span>{cart.shipping_address.country_code?.toUpperCase()}</span>
              </div>

              <div
                className="flex w-full flex-col gap-1"
                data-testid="shipping-contact-summary"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                  {t(idioma, "contacto")}
                </span>
                <span>{cart.shipping_address.phone}</span>
                <span>{cart.email}</span>
              </div>

              <div
                className="flex w-full flex-col gap-1"
                data-testid="billing-address-summary"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                  {t(idioma, "morada_faturacao")}
                </span>

                {sameAsBilling ? (
                  <span>{t(idioma, "moradas_iguais")}</span>
                ) : (
                  <>
                    <span className="font-medium text-ink">
                      {cart.billing_address?.first_name}{" "}
                      {cart.billing_address?.last_name}
                    </span>
                    <span>
                      {cart.billing_address?.address_1}{" "}
                      {cart.billing_address?.address_2}
                    </span>
                    <span>
                      {cart.billing_address?.postal_code},{" "}
                      {cart.billing_address?.city}
                    </span>
                    <span>
                      {cart.billing_address?.country_code?.toUpperCase()}
                    </span>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="flex justify-center py-4">
              <Spinner />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Addresses
