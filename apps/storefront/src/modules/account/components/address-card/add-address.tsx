"use client"

import { Plus } from "lucide-react"
import { useActionState, useEffect, useState } from "react"

import { addCustomerAddress } from "@lib/data/customer"
import useToggleState from "@lib/hooks/use-toggle-state"
import { HttpTypes } from "@medusajs/types"
import CountrySelect from "@modules/checkout/components/country-select"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import Modal from "@modules/common/components/modal"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

const AddAddress = ({
  region,
}: {
  region: HttpTypes.StoreRegion
  addresses: HttpTypes.StoreCustomerAddress[]
}) => {
  const idioma = useIdioma()
  const [successState, setSuccessState] = useState(false)
  const { state, open, close: closeModal } = useToggleState(false)

  const [formState, formAction] = useActionState(addCustomerAddress, {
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

  return (
    <>
      <button
        type="button"
        className="group flex min-h-[220px] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-grey-30 bg-white p-5 text-center transition-colors hover:border-brand-400 hover:bg-brand-50/40 focus-brand"
        onClick={open}
        data-testid="add-address-button"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
          <Plus size={22} aria-hidden />
        </span>
        <span className="text-sm font-semibold text-ink">
          {t(idioma, "nova_morada")}
        </span>
      </button>

      <Modal
        isOpen={state}
        close={close}
        size="large"
        data-testid="add-address-modal"
      >
        <Modal.Title>
          <h2 className="text-lg font-semibold text-ink">
            {t(idioma, "adicionar_morada")}
          </h2>
        </Modal.Title>
        <form action={formAction}>
          <Modal.Body>
            <div className="mt-4 max-h-[60vh] w-full overflow-y-auto pr-1">
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-1 gap-3 xsmall:grid-cols-2">
                  <Input
                    label={t(idioma, "primeiro_nome")}
                    name="first_name"
                    required
                    autoComplete="given-name"
                    data-testid="first-name-input"
                  />
                  <Input
                    label={t(idioma, "apelido")}
                    name="last_name"
                    required
                    autoComplete="family-name"
                    data-testid="last-name-input"
                  />
                </div>
                <Input
                  label={t(idioma, "empresa")}
                  name="company"
                  autoComplete="organization"
                  data-testid="company-input"
                />
                <Input
                  label={t(idioma, "endereco")}
                  name="address_1"
                  required
                  autoComplete="address-line1"
                  data-testid="address-1-input"
                />
                <Input
                  label={t(idioma, "endereco_2")}
                  name="address_2"
                  autoComplete="address-line2"
                  data-testid="address-2-input"
                />
                <div className="grid grid-cols-1 gap-3 xsmall:grid-cols-[144px_1fr]">
                  <Input
                    label={t(idioma, "codigo_postal")}
                    name="postal_code"
                    required
                    autoComplete="postal-code"
                    data-testid="postal-code-input"
                  />
                  <Input
                    label={t(idioma, "cidade")}
                    name="city"
                    required
                    autoComplete="locality"
                    data-testid="city-input"
                  />
                </div>
                <Input
                  label={t(idioma, "provincia")}
                  name="province"
                  autoComplete="address-level1"
                  data-testid="state-input"
                />
                <CountrySelect
                  region={region}
                  name="country_code"
                  required
                  autoComplete="country"
                  data-testid="country-select"
                />
                <Input
                  label={t(idioma, "telefone")}
                  name="phone"
                  autoComplete="phone"
                  data-testid="phone-input"
                />
              </div>

              {formState.error && (
                <p
                  className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-800"
                  data-testid="address-error"
                >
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

export default AddAddress
