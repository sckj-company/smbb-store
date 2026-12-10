import TransferActions from "@modules/order/components/transfer-actions"
import TransferImage from "@modules/order/components/transfer-image"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export default async function TransferPage({
  params,
}: {
  params: Promise<{ id: string; token: string }>
}) {
  const { id, token } = await params
  const idioma = await getIdioma()

  return (
    <div className="page-shell">
      <div className="section-container max-w-xl py-10 sm:py-14">
        <div className="surface-card flex flex-col items-center gap-6 p-6 text-center sm:p-10">
          <TransferImage />

          <h1 className="text-xl font-semibold text-ink sm:text-2xl">
            {t(idioma, "transferencia_titulo").replace("{id}", id)}
          </h1>

          <div className="flex w-full flex-col gap-3 text-left text-sm leading-6 text-grey-60">
            <p>{t(idioma, "transferencia_texto").replace("{id}", id)}</p>
            <p>{t(idioma, "transferencia_texto_2")}</p>
            <p>{t(idioma, "transferencia_texto_3")}</p>
          </div>

          <div className="w-full border-t border-grey-10 pt-6 text-left">
            <TransferActions id={id} token={token} />
          </div>
        </div>
      </div>
    </div>
  )
}
