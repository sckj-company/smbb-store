import {
  ArrowRight,
  BadgeCheck,
  MessageCircle,
  ShoppingBag,
  Wrench,
} from "lucide-react"
import type { Metadata } from "next"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import PageHero from "@modules/common/components/page-hero"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()
  return {
    title: t(idioma, "servicos"),
    description: t(idioma, "servicos_hero_texto"),
  }
}

export default async function ServicosPage() {
  const idioma = await getIdioma()

  const servicos = [
    {
      titulo: "venda",
      texto: "venda_texto",
      href: "/servicos/venda",
      icone: ShoppingBag,
      bullets: ["venda_bullet_1", "venda_bullet_2", "venda_bullet_3"],
    },
    {
      titulo: "manutencao",
      texto: "manutencao_texto",
      href: "/servicos/manutencao",
      icone: Wrench,
      bullets: [
        "manutencao_bullet_1",
        "manutencao_bullet_2",
        "manutencao_bullet_3",
      ],
    },
  ] as const

  return (
    <div className="min-h-screen bg-[#f7f9fc] pb-16">
      <PageHero
        eyebrow={t(idioma, "servicos")}
        title={t(idioma, "servicos_hero_titulo")}
        description={t(idioma, "servicos_hero_texto")}
        breadcrumbLabel={t(idioma, "navegacao_breadcrumb")}
        breadcrumbs={[
          { label: t(idioma, "inicio"), href: "/" },
          { label: t(idioma, "servicos") },
        ]}
      />

      <div className="section-container py-8 sm:py-10">
        <div className="grid gap-5 medium:grid-cols-2">
          {servicos.map((servico) => {
            const Icone = servico.icone

            return (
              <LocalizedClientLink
                key={servico.href}
                href={servico.href}
                className="group surface-card hover-lift flex h-full flex-col p-6 focus-brand sm:p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                  <Icone size={22} aria-hidden />
                </span>

                <h2 className="mt-5 text-xl font-semibold text-ink">
                  {t(idioma, servico.titulo)}
                </h2>
                <p className="mt-2 text-sm leading-6 text-grey-60">
                  {t(idioma, servico.texto)}
                </p>

                <ul className="mt-5 flex flex-col gap-2.5">
                  {servico.bullets.map((bullet) => (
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
                  ))}
                </ul>

                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-brand-700">
                  {t(idioma, "ver_mais")}
                  <ArrowRight
                    size={16}
                    aria-hidden
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </LocalizedClientLink>
            )
          })}
        </div>

        <div className="surface-muted mt-10 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-xl">
            <h2 className="text-lg font-semibold text-ink sm:text-xl">
              {t(idioma, "servicos_cta_titulo")}
            </h2>
            <p className="mt-2 text-sm leading-6 text-grey-60">
              {t(idioma, "servicos_cta_texto")}
            </p>
          </div>
          <div className="flex flex-col gap-3 xsmall:flex-row">
            <LocalizedClientLink href="/contact" className="btn-primary">
              <MessageCircle size={16} />
              {t(idioma, "contacto")}
            </LocalizedClientLink>
            <LocalizedClientLink href="/catalogo" className="btn-secondary">
              {t(idioma, "ver_catalogo")}
            </LocalizedClientLink>
          </div>
        </div>
      </div>
    </div>
  )
}
