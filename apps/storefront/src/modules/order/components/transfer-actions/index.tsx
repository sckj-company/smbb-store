"use client"

import { acceptTransferRequest, declineTransferRequest } from "@lib/data/orders"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"
import { useState } from "react"

type TransferStatus = "pending" | "success" | "error"

const TransferActions = ({ id, token }: { id: string; token: string }) => {
  const idioma = useIdioma()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [status, setStatus] = useState<{
    accept: TransferStatus | null
    decline: TransferStatus | null
  } | null>({
    accept: null,
    decline: null,
  })

  const acceptTransfer = async () => {
    setStatus({ accept: "pending", decline: null })
    setErrorMessage(null)

    const { success, error } = await acceptTransferRequest(id, token)

    if (error) setErrorMessage(error)
    setStatus({ accept: success ? "success" : "error", decline: null })
  }

  const declineTransfer = async () => {
    setStatus({ accept: null, decline: "pending" })
    setErrorMessage(null)

    const { success, error } = await declineTransferRequest(id, token)

    if (error) setErrorMessage(error)
    setStatus({ accept: null, decline: success ? "success" : "error" })
  }

  const pending =
    status?.accept === "pending" || status?.decline === "pending"

  return (
    <div className="flex flex-col gap-4">
      {status?.accept === "success" && (
        <p className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          {t(idioma, "transferencia_aceite_texto").replace("{id}", id)}
        </p>
      )}

      {status?.decline === "success" && (
        <p className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          {t(idioma, "transferencia_recusa_texto").replace("{id}", id)}
        </p>
      )}

      {status?.accept !== "success" && status?.decline !== "success" && (
        <div className="flex flex-col gap-3 xsmall:flex-row">
          <button
            type="button"
            onClick={acceptTransfer}
            disabled={pending}
            aria-busy={status?.accept === "pending"}
            className="btn-primary disabled:opacity-60"
          >
            {t(idioma, "transferencia_aceitar")}
          </button>
          <button
            type="button"
            onClick={declineTransfer}
            disabled={pending}
            aria-busy={status?.decline === "pending"}
            className="btn-secondary disabled:opacity-60"
          >
            {t(idioma, "transferencia_recusar")}
          </button>
        </div>
      )}

      {errorMessage && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {t(idioma, "mensagem_erro")}: {errorMessage}
        </p>
      )}
    </div>
  )
}

export default TransferActions
