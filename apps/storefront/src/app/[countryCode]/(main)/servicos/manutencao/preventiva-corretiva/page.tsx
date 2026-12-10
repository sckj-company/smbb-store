import type { Metadata } from "next"

import PaginaServico from "@modules/servicos/pagina-servico"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()
  return {
    title: t(idioma, "preventiva"),
    description: t(idioma, "preventiva_texto"),
  }
}

export default async function PreventivaCorretivaPage() {
  const idioma = await getIdioma()

  return (
    <PaginaServico
      idioma={idioma}
      tipo="preventiva_corretiva"
      titulo="preventiva"
      descricao="preventiva_texto"
      bullets={[
        "preventiva_bullet_1",
        "preventiva_bullet_2",
        "preventiva_bullet_3",
      ]}
    />
  )
}
