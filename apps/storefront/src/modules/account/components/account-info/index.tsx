import { Disclosure } from "@headlessui/react"
import { CheckCircle2, Pencil } from "lucide-react"
import { useEffect } from "react"

import useToggleState from "@lib/hooks/use-toggle-state"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"
import { useFormStatus } from "react-dom"
import { clx } from "@modules/common/components/ui"

type AccountInfoProps = {
  label: string
  currentInfo: string | React.ReactNode
  isSuccess?: boolean
  isError?: boolean
  errorMessage?: string
  clearState: () => void
  children?: React.ReactNode
  "data-testid"?: string
}

const AccountInfo = ({
  label,
  currentInfo,
  isSuccess,
  isError,
  clearState,
  errorMessage,
  children,
  "data-testid": dataTestid,
}: AccountInfoProps) => {
  const idioma = useIdioma()
  const { state, close, toggle } = useToggleState()
  const { pending } = useFormStatus()

  const handleToggle = () => {
    clearState()
    setTimeout(() => toggle(), 100)
  }

  useEffect(() => {
    if (isSuccess) {
      close()
    }
  }, [isSuccess, close])

  return (
    <div className="text-sm" data-testid={dataTestid}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-grey-50">
            {label}
          </p>
          <div
            className="mt-1 flex flex-1 items-center gap-4 text-ink"
            data-testid="current-info"
          >
            {typeof currentInfo === "string" ? (
              <span className="font-medium">{currentInfo}</span>
            ) : (
              currentInfo
            )}
          </div>
        </div>

        <button
          type={state ? "reset" : "button"}
          onClick={handleToggle}
          className="inline-flex items-center gap-1.5 rounded-full border border-grey-20 px-3 py-1.5 text-xs font-semibold text-grey-60 transition-colors hover:border-brand-200 hover:text-brand-700 focus-brand"
          data-testid="edit-button"
          data-active={state}
        >
          <Pencil size={13} aria-hidden />
          {state ? t(idioma, "cancelar") : t(idioma, "editar")}
        </button>
      </div>

      <Disclosure>
        <Disclosure.Panel
          static
          className={clx(
            "overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out",
            {
              "max-h-[200px] opacity-100": isSuccess,
              "max-h-0 opacity-0": !isSuccess,
            }
          )}
          data-testid="success-message"
        >
          <p className="mt-3 inline-flex items-center gap-2 rounded-xl bg-green-50 px-3 py-2 text-xs font-medium text-green-800">
            <CheckCircle2 size={14} aria-hidden />
            {t(idioma, "atualizado_sucesso").replace("{campo}", label)}
          </p>
        </Disclosure.Panel>
      </Disclosure>

      <Disclosure>
        <Disclosure.Panel
          static
          className={clx(
            "overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out",
            {
              "max-h-[200px] opacity-100": isError,
              "max-h-0 opacity-0": !isError,
            }
          )}
          data-testid="error-message"
        >
          <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-800">
            {errorMessage ?? t(idioma, "erro_generico")}
          </p>
        </Disclosure.Panel>
      </Disclosure>

      <Disclosure>
        <Disclosure.Panel
          static
          className={clx(
            "overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out",
            {
              "max-h-[1600px] opacity-100": state,
              "max-h-0 opacity-0": !state,
            }
          )}
        >
          <div className="flex flex-col gap-3 py-4">
            <div>{children}</div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={pending}
                aria-busy={pending}
                className="btn-primary h-10 w-full px-4 text-sm small:max-w-[160px] disabled:opacity-60"
                data-testid="save-button"
              >
                {pending ? (
                  <span
                    className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                    aria-hidden
                  />
                ) : null}
                {t(idioma, "guardar_alteracoes")}
              </button>
            </div>
          </div>
        </Disclosure.Panel>
      </Disclosure>
    </div>
  )
}

export default AccountInfo
