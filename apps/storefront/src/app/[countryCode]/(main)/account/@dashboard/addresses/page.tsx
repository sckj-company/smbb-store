import { Metadata } from "next"
import { notFound } from "next/navigation"

import AddressBook from "@modules/account/components/address-book"

import { getRegion } from "@lib/data/regions"
import { retrieveCustomer } from "@lib/data/customer"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()

  return {
    title: t(idioma, "conta_moradas_titulo"),
    description: t(idioma, "conta_moradas_texto"),
  }
}

export default async function Addresses(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params
  const { countryCode } = params
  const customer = await retrieveCustomer()
  const region = await getRegion(countryCode)
  const idioma = await getIdioma()

  if (!customer) {
    // Anonymous visitors get the login slot from the account layout.
    return null
  }

  if (!region) {
    notFound()
  }

  return (
    <div className="w-full" data-testid="addresses-page-wrapper">
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-ink sm:text-2xl">
          {t(idioma, "conta_moradas_titulo")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-grey-60">
          {t(idioma, "conta_moradas_texto")}
        </p>
      </div>
      <AddressBook customer={customer} region={region} />
    </div>
  )
}
