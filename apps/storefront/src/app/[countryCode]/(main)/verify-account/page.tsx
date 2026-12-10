import { Metadata } from "next"
import { Suspense } from "react"

import VerifyAccount from "@modules/account/components/verify-account"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()

  return {
    title: t(idioma, "verificar_email"),
    description: t(idioma, "a_verificar_email"),
  }
}

export default async function VerifyAccountPage() {
  const idioma = await getIdioma()

  return (
    <div className="page-shell">
      <div className="section-container flex min-h-[60vh] max-w-xl items-center justify-center py-14">
        <div className="surface-card w-full p-6 sm:p-10">
          <Suspense
            fallback={
              <p className="text-sm text-grey-60">
                {t(idioma, "a_verificar_email")}
              </p>
            }
          >
            <VerifyAccount />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
