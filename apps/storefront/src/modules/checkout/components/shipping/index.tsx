"use client"

import { Radio, RadioGroup } from "@headlessui/react"
import { setShippingMethod } from "@lib/data/cart"
import { calculatePriceForShippingOption } from "@lib/data/fulfillment"
import { t } from "@lib/i18n/dicionario"
import { useIdioma } from "@lib/i18n/use-idioma"
import { convertToLocale } from "@lib/util/money"
import { Loader } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import ErrorMessage from "@modules/checkout/components/error-message"
import MedusaRadio from "@modules/common/components/radio"
import { Button, clx } from "@modules/common/components/ui"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import CheckoutStepHeader from "../checkout-step-header"

const PICKUP_OPTION_ON = "__PICKUP_ON"
const PICKUP_OPTION_OFF = "__PICKUP_OFF"

type ShippingProps = {
  cart: HttpTypes.StoreCart
  availableShippingMethods: HttpTypes.StoreCartShippingOption[] | null
}

function formatAddress(address: HttpTypes.StoreCartAddress) {
  if (!address) {
    return ""
  }

  let ret = ""

  if (address.address_1) {
    ret += ` ${address.address_1}`
  }

  if (address.address_2) {
    ret += `, ${address.address_2}`
  }

  if (address.postal_code) {
    ret += `, ${address.postal_code} ${address.city}`
  }

  if (address.country_code) {
    ret += `, ${address.country_code.toUpperCase()}`
  }

  return ret
}

const optionClass = (active: boolean, disabled: boolean) =>
  clx(
    "mb-2 flex cursor-pointer items-center justify-between gap-4 rounded-xl border px-4 py-4 transition-colors",
    active
      ? "border-brand-400 bg-brand-50/60"
      : "border-grey-20 bg-white hover:border-brand-200 hover:bg-brand-50/40",
    disabled && "cursor-not-allowed opacity-60 hover:border-grey-20 hover:bg-white"
  )

const Shipping: React.FC<ShippingProps> = ({
  cart,
  availableShippingMethods,
}) => {
  const idioma = useIdioma()

  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingPrices, setIsLoadingPrices] = useState(true)

  const [showPickupOptions, setShowPickupOptions] =
    useState<string>(PICKUP_OPTION_OFF)
  const [calculatedPricesMap, setCalculatedPricesMap] = useState<
    Record<string, number>
  >({})
  const [error, setError] = useState<string | null>(null)
  const [shippingMethodId, setShippingMethodId] = useState<string | null>(
    cart.shipping_methods?.at(-1)?.shipping_option_id || null
  )

  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const isOpen = searchParams.get("step") === "delivery"

  const _shippingMethods = availableShippingMethods?.filter(
    (sm) => (sm as unknown as { service_zone?: { fulfillment_set?: { type?: string; location?: { address: HttpTypes.StoreCartAddress } } } }).service_zone?.fulfillment_set?.type !== "pickup"
  )

  const _pickupMethods = availableShippingMethods?.filter(
    (sm) => (sm as unknown as { service_zone?: { fulfillment_set?: { type?: string; location?: { address: HttpTypes.StoreCartAddress } } } }).service_zone?.fulfillment_set?.type === "pickup"
  )

  const hasPickupOptions = !!_pickupMethods?.length

  useEffect(() => {
    setIsLoadingPrices(true)

    if (_shippingMethods?.length) {
      const promises = _shippingMethods
        .filter((sm) => sm.price_type === "calculated")
        .map((sm) => calculatePriceForShippingOption(sm.id, cart.id))

      if (promises.length) {
        Promise.allSettled(promises).then((res) => {
          const pricesMap: Record<string, number> = {}
          res
            .filter((r) => r.status === "fulfilled")
            .forEach((p) => {
              if (p.value?.id) {
                pricesMap[p.value.id] = p.value.amount ?? 0
              }
            })

          setCalculatedPricesMap(pricesMap)
          setIsLoadingPrices(false)
        })
      }
    }

    if (_pickupMethods?.find((m) => m.id === shippingMethodId)) {
      setShowPickupOptions(PICKUP_OPTION_ON)
    }
  }, [availableShippingMethods])

  const handleEdit = () => {
    router.push(pathname + "?step=delivery", { scroll: false })
  }

  const handleSubmit = () => {
    router.push(pathname + "?step=payment", { scroll: false })
  }

  const handleSetShippingMethod = async (
    id: string,
    variant: "shipping" | "pickup"
  ) => {
    setError(null)

    if (variant === "pickup") {
      setShowPickupOptions(PICKUP_OPTION_ON)
    } else {
      setShowPickupOptions(PICKUP_OPTION_OFF)
    }

    let currentId: string | null = null
    setIsLoading(true)
    setShippingMethodId((prev) => {
      currentId = prev
      return id
    })

    await setShippingMethod({ cartId: cart.id, shippingMethodId: id })
      .catch((err) => {
        setShippingMethodId(currentId)

        setError(err.message)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  useEffect(() => {
    setError(null)
  }, [isOpen])

  const hasShippingMethod = (cart.shipping_methods?.length ?? 0) > 0
  const disabled = !isOpen && !hasShippingMethod

  return (
    <div className="surface-card p-5 sm:p-6">
      <CheckoutStepHeader
        step={2}
        title={t(idioma, "entrega")}
        complete={!isOpen && hasShippingMethod}
        dimmed={disabled}
        onEdit={
          !isOpen &&
          cart?.shipping_address &&
          cart?.billing_address &&
          cart?.email
            ? handleEdit
            : undefined
        }
        editLabel={t(idioma, "editar")}
        editTestId="edit-delivery-button"
      />

      {isOpen ? (
        <>
          <div>
            <p className="text-sm font-semibold text-ink">
              {t(idioma, "metodo_envio")}
            </p>
            <p className="mb-4 text-sm text-grey-60">
              {t(idioma, "como_entregar")}
            </p>

            <div className="pb-8" data-testid="delivery-options-container">
              {hasPickupOptions && (
                <RadioGroup
                  value={showPickupOptions}
                  onChange={(_value) => {
                    const id = _pickupMethods.find(
                      (option) => !option.insufficient_inventory
                    )?.id

                    if (id) {
                      handleSetShippingMethod(id, "pickup")
                    }
                  }}
                >
                  <Radio
                    value={PICKUP_OPTION_ON}
                    data-testid="delivery-option-radio"
                    className={optionClass(
                      showPickupOptions === PICKUP_OPTION_ON,
                      false
                    )}
                  >
                    <div className="flex items-center gap-x-3">
                      <MedusaRadio
                        checked={showPickupOptions === PICKUP_OPTION_ON}
                      />
                      <span className="text-sm font-medium text-ink">
                        {t(idioma, "levantar_pedido")}
                      </span>
                    </div>
                    <span className="text-sm text-grey-40">-</span>
                  </Radio>
                </RadioGroup>
              )}

              <RadioGroup
                value={shippingMethodId}
                onChange={(v) => {
                  if (v) {
                    return handleSetShippingMethod(v, "shipping")
                  }
                }}
              >
                {_shippingMethods?.map((option) => {
                  const isDisabled =
                    option.price_type === "calculated" &&
                    !isLoadingPrices &&
                    typeof calculatedPricesMap[option.id] !== "number"

                  return (
                    <Radio
                      key={option.id}
                      value={option.id}
                      data-testid="delivery-option-radio"
                      disabled={isDisabled}
                      className={optionClass(
                        option.id === shippingMethodId,
                        isDisabled
                      )}
                    >
                      <div className="flex items-center gap-x-3">
                        <MedusaRadio
                          checked={option.id === shippingMethodId}
                        />
                        <span className="text-sm font-medium text-ink">
                          {option.name}
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-ink">
                        {option.price_type === "flat" ? (
                          convertToLocale({
                            amount: option.amount!,
                            currency_code: cart?.currency_code,
                          })
                        ) : calculatedPricesMap[option.id] ? (
                          convertToLocale({
                            amount: calculatedPricesMap[option.id],
                            currency_code: cart?.currency_code,
                          })
                        ) : isLoadingPrices ? (
                          <Loader />
                        ) : (
                          "-"
                        )}
                      </span>
                    </Radio>
                  )
                })}
              </RadioGroup>
            </div>
          </div>

          {showPickupOptions === PICKUP_OPTION_ON && (
            <div>
              <p className="text-sm font-semibold text-ink">
                {t(idioma, "loja")}
              </p>
              <p className="mb-4 text-sm text-grey-60">
                {t(idioma, "escolher_loja")}
              </p>

              <div className="pb-8" data-testid="delivery-options-container">
                <RadioGroup
                  value={shippingMethodId}
                  onChange={(v) => {
                    if (v) {
                      return handleSetShippingMethod(v, "pickup")
                    }
                  }}
                >
                  {_pickupMethods?.map((option) => {
                    return (
                      <Radio
                        key={option.id}
                        value={option.id}
                        disabled={option.insufficient_inventory}
                        data-testid="delivery-option-radio"
                        className={optionClass(
                          option.id === shippingMethodId,
                          !!option.insufficient_inventory
                        )}
                      >
                        <div className="flex items-start gap-x-3">
                          <div className="pt-1">
                            <MedusaRadio
                              checked={option.id === shippingMethodId}
                            />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-medium text-ink">
                              {option.name}
                            </span>
                            <span className="text-sm text-grey-60">
                              {formatAddress(
                                (option as unknown as { service_zone?: { fulfillment_set?: { location?: { address: HttpTypes.StoreCartAddress } } } }).service_zone?.fulfillment_set?.location
                                  ?.address as HttpTypes.StoreCartAddress
                              )}
                            </span>
                          </div>
                        </div>
                        <span className="text-sm font-semibold text-ink">
                          {convertToLocale({
                            amount: option.amount!,
                            currency_code: cart?.currency_code,
                          })}
                        </span>
                      </Radio>
                    )
                  })}
                </RadioGroup>
              </div>
            </div>
          )}

          <div>
            <ErrorMessage
              error={error}
              data-testid="delivery-option-error-message"
            />
            <Button
              size="large"
              className="mt-2 w-full sm:w-auto"
              onClick={handleSubmit}
              isLoading={isLoading}
              disabled={!cart.shipping_methods?.[0]}
              data-testid="submit-delivery-option-button"
            >
              {t(idioma, "continuar_pagamento")}
            </Button>
          </div>
        </>
      ) : (
        <div>
          {hasShippingMethod && (
            <div className="flex w-full flex-col gap-1 text-sm small:w-1/2">
              <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                {t(idioma, "metodo")}
              </span>
              <span className="text-grey-60">
                {cart.shipping_methods!.at(-1)!.name}{" "}
                {convertToLocale({
                  amount: cart.shipping_methods!.at(-1)!.amount!,
                  currency_code: cart?.currency_code,
                })}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Shipping
