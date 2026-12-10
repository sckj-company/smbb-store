import type { Metadata } from "next"
import { ArrowRight, MessageCircle } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import PageHero from "@modules/common/components/page-hero"
import CatalogoExplorer from "@modules/catalogo/components/catalogo-explorer"
import { getCatalogoData } from "@modules/catalogo/data"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

type Props = {
  params: Promise<{ countryCode: string }>
}

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()
  return {
    title: t(idioma, "catalogo"),
    description: t(idioma, "catalogo_hero_texto"),
  }
}

export default async function CatalogoPage(props: Props) {
  const { countryCode } = await props.params
  const idioma = await getIdioma()

  const { produtos, categorias, labels } = await getCatalogoData(
    countryCode,
    idioma
  )

  return (
    <div className="min-h-screen bg-[#f7f9fc] pb-20">
      <PageHero
        eyebrow={t(idioma, "catalogo")}
        title={t(idioma, "catalogo_hero_titulo")}
        description={t(idioma, "catalogo_hero_texto")}
        breadcrumbLabel={t(idioma, "navegacao_breadcrumb")}
        breadcrumbs={[
          { label: t(idioma, "inicio"), href: "/" },
          { label: t(idioma, "catalogo") },
        ]}
      />

      <div className="section-container py-8 sm:py-10">
        <CatalogoExplorer
          produtos={produtos}
          categorias={categorias}
          labels={labels}
        />

        <div className="surface-card mt-12 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-xl">
            <h2 className="text-lg font-semibold text-ink sm:text-xl">
              {t(idioma, "catalogo_assistencia_titulo")}
            </h2>
            <p className="mt-2 text-sm leading-6 text-grey-60">
              {t(idioma, "catalogo_assistencia_texto")}
            </p>
          </div>
          <div className="flex flex-col gap-3 xsmall:flex-row">
            <LocalizedClientLink href="/contact" className="btn-primary">
              <MessageCircle size={16} />
              {t(idioma, "contacto")}
            </LocalizedClientLink>
            <LocalizedClientLink href="/servicos" className="btn-secondary">
              {t(idioma, "servicos")}
              <ArrowRight size={16} />
            </LocalizedClientLink>
          </div>
        </div>
      </div>
    </div>
  )
}
