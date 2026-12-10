import type { Metadata } from "next"

import PaginaServico from "@modules/servicos/pagina-servico"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()
  return {
    title: t(idioma, "recarga"),
    description: t(idioma, "recarga_texto"),
  }
}

export default async function RecargaPage() {
  const idioma = await getIdioma()

  return (
    <PaginaServico
      idioma={idioma}
      tipo="recarga"
      titulo="recarga"
      descricao="recarga_texto"
      bullets={["recarga_bullet_1", "recarga_bullet_2", "recarga_bullet_3"]}
    />
  )
}
