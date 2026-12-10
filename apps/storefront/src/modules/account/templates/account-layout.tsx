import React from "react"

import UnderlineLink from "@modules/common/components/interactive-link"

import AccountNav from "../components/account-nav"
import { HttpTypes } from "@medusajs/types"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

interface AccountLayoutProps {
  customer: HttpTypes.StoreCustomer | null
  children: React.ReactNode
}

const AccountLayout = async ({ customer, children }: AccountLayoutProps) => {
  const idioma = await getIdioma()

  return (
    <div className="page-shell" data-testid="account-page">
      <div className="content-container">
        <header className="mx-auto mb-6 max-w-6xl">
          <p className="section-eyebrow">{t(idioma, "conta")}</p>
          <h1 className="page-heading mt-2">{t(idioma, "conta")}</h1>
        </header>

        <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-grey-20 bg-white shadow-sm">
          <div className="grid grid-cols-1 small:grid-cols-[240px_minmax(0,1fr)]">
            {customer && (
              <aside className="border-b border-grey-20 bg-grey-5 p-5 small:border-b-0 small:border-r sm:p-7">
                <AccountNav customer={customer} />
              </aside>
            )}
            <div className="min-w-0 p-5 sm:p-8">{children}</div>
          </div>
          <div className="flex flex-col justify-between gap-5 border-t border-grey-20 bg-grey-5 px-5 py-6 sm:flex-row sm:items-center sm:px-8">
            <div>
              <h2 className="text-base font-semibold text-ink">
                {t(idioma, "conta_ajuda_titulo")}
              </h2>
              <p className="mt-1 text-sm text-grey-60">
                {t(idioma, "conta_ajuda_texto")}
              </p>
            </div>
            <UnderlineLink href="/contact">
              {t(idioma, "falar_smbb")}
            </UnderlineLink>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AccountLayout
