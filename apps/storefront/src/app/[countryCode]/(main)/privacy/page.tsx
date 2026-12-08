import { Metadata } from "next"

import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import { PolicyPage } from "@modules/policies/templates"

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How SMBB collects and uses personal data.",
}

export default async function PrivacyPage() {
  const idioma = await getIdioma()
  const texto =
    idioma === "pt-zh"
      ? `${t("pt", "politica_privacidade_texto")}\n\n${t("zh", "politica_privacidade_texto")}`
      : t(idioma, "politica_privacidade_texto")

  return (
    <PolicyPage title={t(idioma, "privacidade")}>
      {texto.split("\n\n").map((paragrafo, indice) => (
        <p key={indice}>{paragrafo}</p>
      ))}
    </PolicyPage>
  )
}
