import { Metadata } from "next"

import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import { PolicyPage } from "@modules/policies/templates"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()
  return { title: t(idioma, "privacidade") }
}

export default async function PrivacyPage() {
  const idioma = await getIdioma()
  const texto =
    idioma === "pt-zh"
      ? `${t("pt", "politica_privacidade_texto")}\n\n${t("zh", "politica_privacidade_texto")}`
      : t(idioma, "politica_privacidade_texto")

  return (
    <PolicyPage idioma={idioma} title={t(idioma, "privacidade")}>
      {texto.split("\n\n").map((paragrafo, indice) => (
        <p key={indice}>{paragrafo}</p>
      ))}
    </PolicyPage>
  )
}
