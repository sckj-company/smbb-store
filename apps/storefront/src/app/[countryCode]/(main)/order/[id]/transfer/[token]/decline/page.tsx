import { CheckCircle2, AlertCircle } from "lucide-react"

import { declineTransferRequest } from "@lib/data/orders"
import TransferImage from "@modules/order/components/transfer-image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export default async function TransferPage({
  params,
}: {
  params: Promise<{ id: string; token: string }>
}) {
  const { id, token } = await params
  const idioma = await getIdioma()

  const { success, error } = await declineTransferRequest(id, token)

  return (
    <div className="page-shell">
      <div className="section-container max-w-xl py-10 sm:py-14">
        <div className="surface-card flex flex-col items-center gap-5 p-6 text-center sm:p-10">
          <TransferImage />

          <span
            className={`flex h-14 w-14 items-center justify-center rounded-full ${
              success
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {success ? (
              <CheckCircle2 size={26} aria-hidden />
            ) : (
              <AlertCircle size={26} aria-hidden />
            )}
          </span>

          {success ? (
            <>
              <h1 className="text-xl font-semibold text-ink sm:text-2xl">
                {t(idioma, "transferencia_recusa_titulo")}
              </h1>
              <p className="max-w-md text-sm leading-6 text-grey-60">
                {t(idioma, "transferencia_recusa_texto").replace("{id}", id)}
              </p>
            </>
          ) : (
            <>
              <p className="max-w-md text-sm leading-6 text-grey-60">
                {t(idioma, "transferencia_erro")}
              </p>
              {error && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                  {t(idioma, "mensagem_erro")}: {error}
                </p>
              )}
            </>
          )}

          <LocalizedClientLink href="/account/orders" className="btn-secondary mt-2">
            {t(idioma, "voltar_resumo")}
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}
