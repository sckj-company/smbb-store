import Image from "next/image"
import { Clock, MapPin, Phone } from "lucide-react"
import type { Metadata } from "next"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CatalogoExplorer from "@modules/catalogo/components/catalogo-explorer"
import { getCatalogoData } from "@modules/catalogo/data"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()

  return {
    title: t(idioma, "catalogo"),
    description: t(idioma, "catalogo_hero_texto"),
  }
}

export default async function CatalogoInfoPage({
  params,
}: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await params
  const idioma = await getIdioma()

  const { produtos, categorias, labels } = await getCatalogoData(
    countryCode,
    idioma
  )

  return (
    <div className="min-h-screen bg-[#f7f9fc] pb-28">
      <div className="section-container pt-6 sm:pt-8">
        <div className="surface-card p-5 sm:p-6">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-2 ring-1 ring-grey-20">
              <Image
                src="/logo.png"
                alt="SMBB"
                width={200}
                height={65}
                className="h-auto w-full"
              />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-600">
                {t(idioma, "catalogo")}
              </p>
              <h1 className="mt-1 text-lg font-semibold leading-6 text-ink sm:text-xl">
                {t(idioma, "smbb_descricao")}
              </h1>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2 border-t border-grey-10 pt-4 text-sm text-grey-60">
            <span className="flex items-center gap-2">
              <Clock size={16} className="shrink-0 text-brand-600" aria-hidden />
              {t(idioma, "aberto")}
            </span>
            <span className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-brand-600" aria-hidden />
              {t(idioma, "telefone_smbb")}
            </span>
            <span className="flex items-start gap-2">
              <MapPin
                size={16}
                className="mt-0.5 shrink-0 text-brand-600"
                aria-hidden
              />
              <span className="whitespace-pre-line">
                {t(idioma, "endereco_smbb")}
              </span>
            </span>
          </div>
        </div>

        <div className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-ink sm:text-xl">
                {t(idioma, "catalogo")}
              </h2>
              <p className="mt-1 text-sm leading-6 text-grey-60">
                {t(idioma, "catalogo_hero_texto")}
              </p>
            </div>
            <LocalizedClientLink
              href="/contact"
              className="btn-secondary"
            >
              {t(idioma, "contacto")}
            </LocalizedClientLink>
          </div>

          <div className="mt-5">
            <CatalogoExplorer
              produtos={produtos}
              categorias={categorias}
              labels={labels}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
