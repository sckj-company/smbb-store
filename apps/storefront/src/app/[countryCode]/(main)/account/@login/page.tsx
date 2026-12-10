import { Metadata } from "next"

import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import LoginTemplate from "@modules/account/templates/login-template"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()

  return {
    title: t(idioma, "conta"),
    description: t(idioma, "conta_beneficio_1"),
  }
}

export default function Login() {
  return <LoginTemplate />
}
