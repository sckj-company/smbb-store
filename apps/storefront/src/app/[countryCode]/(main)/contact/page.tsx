import { Metadata } from "next"

import { getIdioma } from "@lib/i18n/idioma"
import FormularioContacto from "@modules/contacto/formulario-contacto"

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact SMBB.",
}

export default async function ContactPage() {
  const idioma = await getIdioma()

  return <FormularioContacto idioma={idioma} />
}
