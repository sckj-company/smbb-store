import { ArrowRight, BadgeCheck, ClipboardCheck, RefreshCw } from "lucide-react"
import type { Metadata } from "next"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import PageHero from "@modules/common/components/page-hero"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()
  return {
    title: t(idioma, "manutencao"),
    description: t(idioma, "manutencao_hero_texto"),
  }
}

export default async function ManutencaoPage() {
  const idioma = await getIdioma()

  const opcoes = [
    {
      titulo: "recarga",
      texto: "recarga_texto",
      href: "/servicos/manutencao/recarga",
      icone: RefreshCw,
      bullets: ["recarga_bullet_1", "recarga_bullet_2", "recarga_bullet_3"],
    },
    {
      titulo: "preventiva",
      texto: "preventiva_texto",
      href: "/servicos/manutencao/preventiva-corretiva",
      icone: ClipboardCheck,
      bullets: [
        "preventiva_bullet_1",
        "preventiva_bullet_2",
        "preventiva_bullet_3",
      ],
    },
  ] as const

  return (
    <div className="min-h-screen bg-[#f7f9fc] pb-16">
      <PageHero
        eyebrow={t(idioma, "servicos")}
        title={t(idioma, "manutencao")}
        description={t(idioma, "manutencao_hero_texto")}
        breadcrumbLabel={t(idioma, "navegacao_breadcrumb")}
        breadcrumbs={[
          { label: t(idioma, "inicio"), href: "/" },
          { label: t(idioma, "servicos"), href: "/servicos" },
          { label: t(idioma, "manutencao") },
        ]}
      />

      <div className="section-container py-8 sm:py-10">
        <div className="grid gap-5 medium:grid-cols-2">
          {opcoes.map((opcao) => {
            const Icone = opcao.icone

            return (
              <LocalizedClientLink
                key={opcao.href}
                href={opcao.href}
                className="group surface-card hover-lift flex h-full flex-col p-6 focus-brand sm:p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                  <Icone size={22} aria-hidden />
                </span>

                <h2 className="mt-5 text-xl font-semibold text-ink">
                  {t(idioma, opcao.titulo)}
                </h2>
                <p className="mt-2 text-sm leading-6 text-grey-60">
                  {t(idioma, opcao.texto)}
                </p>

                <ul className="mt-5 flex flex-col gap-2.5">
                  {opcao.bullets.map((bullet) => (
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
                  {t(idioma, "solicitar")}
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
      </div>
    </div>
  )
}
