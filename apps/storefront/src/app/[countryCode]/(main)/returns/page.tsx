import { Metadata } from "next"

import { getStorePolicies } from "@lib/data/store-policies"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import { PoliciesUnavailable, PolicyPage } from "@modules/policies/templates"

export const metadata: Metadata = {
  title: "Return policy",
  description: "How to return items and get a refund.",
}

export default async function ReturnsPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  const idioma = await getIdioma()
  const { current } = await getStorePolicies(countryCode)

  return (
    <PolicyPage title={t(idioma, "politica_devolucao")}>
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
            You can return items within {current.returnWindowDays} days of
            delivery. Items are returned by mail.
          </p>
          <p>
            {current.freeReturns
              ? "Return shipping is free."
              : "Return shipping costs are paid by the customer."}
          </p>
        </>
      ) : (
        <PoliciesUnavailable />
      )}
    </PolicyPage>
  )
}
