import { Metadata } from "next"

import { getStorePolicies } from "@lib/data/store-policies"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import { PoliciesUnavailable, PolicyPage } from "@modules/policies/templates"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()
  return { title: t(idioma, "politica_devolucao") }
}

export default async function ReturnsPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  const idioma = await getIdioma()
  const { current } = await getStorePolicies(countryCode)

  return (
    <PolicyPage idioma={idioma} title={t(idioma, "politica_devolucao")}>
      {(idioma === "pt-zh"
        ? `${t("pt", "politica_devolucao_texto")}\n\n${t("zh", "politica_devolucao_texto")}`
        : t(idioma, "politica_devolucao_texto")
      )
        .split("\n\n")
        .map((paragrafo, indice) => (
          <p key={indice}>{paragrafo}</p>
        ))}
      {current ? (
        <>
          <p>
            {t(idioma, "devolucao_prazo").replace(
              "{dias}",
              String(current.returnWindowDays)
            )}
          </p>
          <p>
            {current.freeReturns
              ? t(idioma, "devolucao_gratis")
              : t(idioma, "devolucao_custo")}
          </p>
        </>
      ) : (
        <PoliciesUnavailable idioma={idioma} />
      )}
    </PolicyPage>
  )
}
