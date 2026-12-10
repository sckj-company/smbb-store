import { Metadata } from "next"

import { getStorePolicies } from "@lib/data/store-policies"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import {
  PoliciesUnavailable,
  PolicyPage,
  ShippingSummary,
} from "@modules/policies/templates"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()
  return { title: t(idioma, "info_envio") }
}

export default async function ShippingPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  const idioma = await getIdioma()
  const { current, currencyCode } = await getStorePolicies(countryCode)

  return (
    <PolicyPage idioma={idioma} title={t(idioma, "info_envio")}>
      {current ? (
        <>
          <p>
            {t(idioma, "envio_intro").replace(
              "{pais}",
              countryCode.toUpperCase()
            )}
          </p>
          <ShippingSummary
            policies={current}
            currencyCode={currencyCode}
            idioma={idioma}
          />
          <p className="text-grey-50">{t(idioma, "envio_checkout")}</p>
        </>
      ) : (
        <PoliciesUnavailable idioma={idioma} />
      )}
    </PolicyPage>
  )
}
