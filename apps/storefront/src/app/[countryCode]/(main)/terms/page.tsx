import { Metadata } from "next"

import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import { PolicyPage } from "@modules/policies/templates"

export const metadata: Metadata = {
  title: "Terms of service",
  description: "Terms and conditions that apply to purchases from SMBB.",
}

export default async function TermsPage() {
  const idioma = await getIdioma()
  const texto =
    idioma === "pt-zh"
      ? `${t("pt", "termos_servico_texto")}\n\n${t("zh", "termos_servico_texto")}`
      : t(idioma, "termos_servico_texto")

  return (
    <PolicyPage title={t(idioma, "termos")}>
      {texto.split("\n\n").map((paragrafo, indice) => (
        <p key={indice}>{paragrafo}</p>
      ))}
    </PolicyPage>
  )
}
