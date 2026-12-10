import { Metadata } from "next"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export const metadata: Metadata = {
  title: "404",
  description: "Something went wrong",
}

export default async function NotFound() {
  const idioma = await getIdioma()

  return (
    <div className="page-shell">
      <div className="section-container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="text-6xl font-semibold tracking-tight text-brand-100 sm:text-7xl">
          404
        </p>
        <h1 className="mt-4 text-2xl font-semibold text-ink sm:text-3xl">
          {t(idioma, "pagina_nao_encontrada")}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-grey-60">
          {t(idioma, "pagina_nao_encontrada_texto")}
        </p>
        <LocalizedClientLink href="/" className="btn-primary mt-6">
          {t(idioma, "voltar_inicio")}
        </LocalizedClientLink>
      </div>
    </div>
  )
}
