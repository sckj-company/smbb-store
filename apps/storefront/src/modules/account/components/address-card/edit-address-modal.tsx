"use client"

import { Loader2, MapPin, Pencil, Trash2 } from "lucide-react"
import React, { useActionState, useEffect, useState } from "react"

import {
  deleteCustomerAddress,
  updateCustomerAddress,
} from "@lib/data/customer"
import useToggleState from "@lib/hooks/use-toggle-state"
import { HttpTypes } from "@medusajs/types"
import CountrySelect from "@modules/checkout/components/country-select"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import Modal from "@modules/common/components/modal"
import { clx } from "@modules/common/components/ui"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

type EditAddressProps = {
  region: HttpTypes.StoreRegion
  address: HttpTypes.StoreCustomerAddress
  isActive?: boolean
}

const EditAddress: React.FC<EditAddressProps> = ({
  region,
  address,
  isActive = false,
}) => {
  const idioma = useIdioma()
  const [removing, setRemoving] = useState(false)
  const [successState, setSuccessState] = useState(false)
  const { state, open, close: closeModal } = useToggleState(false)

  const [formState, formAction] = useActionState(updateCustomerAddress, {
    success: false,
    error: null,
  } as { success: boolean; error: string | null })

  const close = () => {
    setSuccessState(false)
    closeModal()
  }

  useEffect(() => {
    if (successState) {
      close()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [successState])

  useEffect(() => {
    if (formState.success) {
      setSuccessState(true)
    }
  }, [formState])

  const removeAddress = async () => {
    setRemoving(true)
    await deleteCustomerAddress(address.id)
    setRemoving(false)
  }

  return (
    <>
      <div
        className={clx(
          "flex min-h-[220px] w-full flex-col justify-between rounded-2xl border bg-white p-5 transition-colors",
          isActive ? "border-brand-400" : "border-grey-20"
        )}
        data-testid="address-container"
      >
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3
              className="text-sm font-semibold text-ink"
              data-testid="address-name"
            >
              {address.first_name} {address.last_name}
            </h3>
            {isActive && (
              <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-700">
                {t(idioma, "morada_predefinida")}
              </span>
            )}
          </div>

          {address.company && (
            <p className="mt-1 text-sm text-grey-60" data-testid="address-company">
              {address.company}
            </p>
          )}

          <div className="mt-3 flex gap-2 text-sm leading-6 text-grey-60">
            <MapPin
              size={15}
              className="mt-1 shrink-0 text-brand-600"
              aria-hidden
            />
            <div className="flex flex-col" data-testid="address-address">
              <span>
                {address.address_1}
                {address.address_2 ? `, ${address.address_2}` : ""}
              </span>
              <span data-testid="address-postal-city">
                {address.postal_code}, {address.city}
              </span>
              <span data-testid="address-province-country">
                {address.province && `${address.province}, `}
                {address.country_code?.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-4 border-t border-grey-10 pt-3">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-grey-60 transition-colors hover:text-brand-700 focus-brand"
            onClick={open}
            data-testid="address-edit-button"
          >
            <Pencil size={14} aria-hidden />
            {t(idioma, "editar")}
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-grey-60 transition-colors hover:text-red-700 focus-brand"
            onClick={removeAddress}
            disabled={removing}
            data-testid="address-delete-button"
          >
            {removing ? (
              <Loader2 size={14} className="animate-spin" aria-hidden />
            ) : (
              <Trash2 size={14} aria-hidden />
            )}
            {t(idioma, "apagar")}
          </button>
        </div>
      </div>

      <Modal
        isOpen={state}
        close={close}
        size="large"
        data-testid="edit-address-modal"
      >
        <Modal.Title>
          <h2 className="text-lg font-semibold text-ink">
            {t(idioma, "editar_morada")}
          </h2>
        </Modal.Title>
        <form action={formAction}>
          <input type="hidden" name="addressId" value={address.id} />
          <Modal.Body>
            <div className="mt-4 max-h-[60vh] w-full overflow-y-auto pr-1">
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-1 gap-3 xsmall:grid-cols-2">
                  <Input
                    label={t(idioma, "primeiro_nome")}
                    name="first_name"
                    required
                    autoComplete="given-name"
                    defaultValue={address.first_name || undefined}
                    data-testid="first-name-input"
                  />
                  <Input
                    label={t(idioma, "apelido")}
                    name="last_name"
                    required
                    autoComplete="family-name"
                    defaultValue={address.last_name || undefined}
                    data-testid="last-name-input"
                  />
                </div>
                <Input
                  label={t(idioma, "empresa")}
                  name="company"
                  autoComplete="organization"
                  defaultValue={address.company || undefined}
                  data-testid="company-input"
                />
                <Input
                  label={t(idioma, "endereco")}
                  name="address_1"
                  required
                  autoComplete="address-line1"
                  defaultValue={address.address_1 || undefined}
                  data-testid="address-1-input"
                />
                <Input
                  label={t(idioma, "endereco_2")}
                  name="address_2"
                  autoComplete="address-line2"
                  defaultValue={address.address_2 || undefined}
                  data-testid="address-2-input"
                />
                <div className="grid grid-cols-1 gap-3 xsmall:grid-cols-[144px_1fr]">
                  <Input
                    label={t(idioma, "codigo_postal")}
                    name="postal_code"
                    required
                    autoComplete="postal-code"
                    defaultValue={address.postal_code || undefined}
                    data-testid="postal-code-input"
                  />
                  <Input
                    label={t(idioma, "cidade")}
                    name="city"
                    required
                    autoComplete="locality"
                    defaultValue={address.city || undefined}
                    data-testid="city-input"
                  />
                </div>
                <Input
                  label={t(idioma, "provincia")}
                  name="province"
                  autoComplete="address-level1"
                  defaultValue={address.province || undefined}
                  data-testid="state-input"
                />
                <CountrySelect
                  name="country_code"
                  region={region}
                  required
                  autoComplete="country"
                  defaultValue={address.country_code || undefined}
                  data-testid="country-select"
                />
                <Input
                  label={t(idioma, "telefone")}
                  name="phone"
                  autoComplete="phone"
                  defaultValue={address.phone || undefined}
                  data-testid="phone-input"
                />
              </div>

              {formState.error && (
                <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-800">
                  {formState.error}
                </p>
              )}
            </div>
          </Modal.Body>
          <Modal.Footer>
            <div className="mt-6 flex w-full flex-col gap-3 xsmall:flex-row xsmall:justify-end">
              <button
                type="reset"
                onClick={close}
                className="btn-secondary h-10"
                data-testid="cancel-button"
              >
                {t(idioma, "cancelar")}
              </button>
              <SubmitButton className="btn-primary h-10" data-testid="save-button">
                {t(idioma, "guardar")}
              </SubmitButton>
            </div>
          </Modal.Footer>
        </form>
      </Modal>
    </>
  )
}

export default EditAddress
