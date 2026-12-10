import { Metadata } from "next"

import ProfilePhone from "@modules/account/components/profile-phone"
import ProfileBillingAddress from "@modules/account/components/profile-billing-address"
import ProfileEmail from "@modules/account/components/profile-email"
import ProfileName from "@modules/account/components/profile-name"
import { listRegions } from "@lib/data/regions"
import { retrieveCustomer } from "@lib/data/customer"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()

  return {
    title: t(idioma, "conta_perfil_titulo"),
    description: t(idioma, "conta_perfil_texto"),
  }
}

export default async function Profile() {
  const customer = await retrieveCustomer()
  const regions = await listRegions()
  const idioma = await getIdioma()

  if (!customer) {
    // Anonymous visitors get the login slot from the account layout.
    return null
  }

  if (!regions) {
    return null
  }

  return (
    <div className="w-full" data-testid="profile-page-wrapper">
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-ink sm:text-2xl">
          {t(idioma, "conta_perfil_titulo")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-grey-60">
          {t(idioma, "conta_perfil_texto")}
        </p>
      </div>
      <div className="flex w-full flex-col gap-6">
        <ProfileName customer={customer} />
        <Divider />
        <ProfileEmail customer={customer} />
        <Divider />
        <ProfilePhone customer={customer} />
        <Divider />
        <ProfileBillingAddress customer={customer} regions={regions} />
      </div>
    </div>
  )
}

const Divider = () => {
  return <div className="h-px w-full bg-grey-10" />
}
