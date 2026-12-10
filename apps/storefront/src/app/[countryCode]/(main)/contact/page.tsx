import { Metadata } from "next"

import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import FormularioContacto from "@modules/contacto/formulario-contacto"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()

  return {
    title: t(idioma, "contacto"),
    description: t(idioma, "contacto_hero_texto"),
  }
}

export default async function ContactPage() {
  const idioma = await getIdioma()

  return <FormularioContacto idioma={idioma} />
}
