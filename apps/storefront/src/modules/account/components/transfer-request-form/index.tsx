"use client"

import { CheckCircle2, X } from "lucide-react"
import { useActionState, useEffect, useState } from "react"

import { createTransferRequest } from "@lib/data/orders"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

export default function TransferRequestForm() {
  const idioma = useIdioma()
  const [showSuccess, setShowSuccess] = useState(false)

  const [state, formAction] = useActionState(createTransferRequest, {
    success: false,
    error: null,
    order: null,
  })

  useEffect(() => {
    if (state.success && state.order) {
      setShowSuccess(true)
    }
  }, [state.success, state.order])

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="grid w-full items-start gap-x-8 gap-y-4 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold text-ink">
            {t(idioma, "transferir_pedido_titulo")}
          </h3>
          <p className="mt-1 text-sm leading-6 text-grey-60">
            {t(idioma, "transferir_pedido_texto")}
          </p>
        </div>

        <form action={formAction} className="flex flex-col gap-2 sm:items-end">
          <input
            className="field w-full"
            name="order_id"
            placeholder={t(idioma, "id_pedido")}
            aria-label={t(idioma, "id_pedido")}
          />
          <SubmitButton
            variant="secondary"
            className="btn-secondary h-10 w-fit self-end whitespace-nowrap text-sm"
          >
            {t(idioma, "pedir_transferencia")}
          </SubmitButton>
        </form>
      </div>

      {!state.success && state.error && (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-800 sm:text-right">
          {state.error}
        </p>
      )}

      {showSuccess && (
        <div className="flex w-full items-start justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
          <div className="flex items-start gap-2">
            <CheckCircle2
              size={18}
              className="mt-0.5 shrink-0 text-green-700"
              aria-hidden
            />
            <div className="text-sm text-green-900">
              <p className="font-medium">
                {t(idioma, "transferencia_pedida").replace(
                  "{id}",
                  state.order?.id ?? ""
                )}
              </p>
              <p className="mt-1 text-green-800">
                {t(idioma, "transferencia_email_enviado").replace(
                  "{email}",
                  state.order?.email ?? ""
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowSuccess(false)}
            aria-label={t(idioma, "fechar")}
            className="text-green-700 transition-colors hover:text-green-900 focus-brand"
          >
            <X size={16} aria-hidden />
          </button>
        </div>
      )}
    </div>
  )
}
