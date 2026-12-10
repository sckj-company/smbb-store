import { BadgeCheck, MessageCircle, Store } from "lucide-react"
import type { Metadata } from "next"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import PageHero from "@modules/common/components/page-hero"
import QrCatalogo from "@modules/servicos/qr-catalogo"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()
  return {
    title: t(idioma, "venda"),
    description: t(idioma, "venda_intro"),
  }
}

export default async function VendaPage({
  params,
}: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await params
  const idioma = await getIdioma()
  const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:8001"
  const url = `${base}/${countryCode}/catalogo-info`

  return (
    <div className="min-h-screen bg-[#f7f9fc] pb-16">
      <PageHero
        eyebrow={t(idioma, "servicos")}
        title={t(idioma, "venda")}
        description={t(idioma, "venda_intro")}
        breadcrumbLabel={t(idioma, "navegacao_breadcrumb")}
        breadcrumbs={[
          { label: t(idioma, "inicio"), href: "/" },
          { label: t(idioma, "servicos"), href: "/servicos" },
          { label: t(idioma, "venda") },
        ]}
      />

      <div className="section-container py-8 sm:py-10">
        <div className="mx-auto grid max-w-4xl items-start gap-6 medium:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <QrCatalogo url={url} idioma={idioma} />

          <div className="surface-card flex flex-col gap-5 p-6 sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <Store size={22} aria-hidden />
            </span>

            <div>
              <h2 className="text-lg font-semibold text-ink sm:text-xl">
                {t(idioma, "servicos_venda_info_titulo")}
              </h2>
              <p className="mt-2 text-sm leading-6 text-grey-60">
                {t(idioma, "servicos_venda_info_texto")}
              </p>
            </div>

            <ul className="flex flex-col gap-2.5">
              {(["venda_bullet_1", "venda_bullet_2", "venda_bullet_3"] as const).map(
                (bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-grey-70"
                  >
                    <BadgeCheck
                      size={17}
                      className="mt-0.5 shrink-0 text-brand-600"
                      aria-hidden
                    />
                    {t(idioma, bullet)}
                  </li>
                )
              )}
            </ul>

            <div className="mt-auto flex flex-col gap-3 border-t border-grey-10 pt-5">
              <LocalizedClientLink href="/catalogo" className="btn-primary">
                {t(idioma, "ver_catalogo")}
              </LocalizedClientLink>
              <LocalizedClientLink href="/contact" className="btn-secondary">
                <MessageCircle size={16} />
                {t(idioma, "contacto")}
              </LocalizedClientLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
