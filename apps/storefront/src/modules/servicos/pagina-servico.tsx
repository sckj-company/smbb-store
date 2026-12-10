import { BadgeCheck, MessageCircle, Phone } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import PageHero from "@modules/common/components/page-hero"
import FormularioManutencao from "./formulario-manutencao"
import { t, type Chave, type Idioma } from "@lib/i18n/dicionario"

type PaginaServicoProps = {
  idioma: Idioma
  tipo: "recarga" | "preventiva_corretiva"
  titulo: Chave
  descricao: Chave
  bullets: Chave[]
}

/**
 * Moldura partilhada das páginas de serviço de manutenção: cabeçalho,
 * formulário de pedido e painel lateral com o que está incluído.
 */
export default function PaginaServico({
  idioma,
  tipo,
  titulo,
  descricao,
  bullets,
}: PaginaServicoProps) {
  return (
    <div className="min-h-screen bg-[#f7f9fc] pb-16">
      <PageHero
        eyebrow={t(idioma, "servicos")}
        title={t(idioma, titulo)}
        description={t(idioma, descricao)}
        breadcrumbLabel={t(idioma, "navegacao_breadcrumb")}
        breadcrumbs={[
          { label: t(idioma, "inicio"), href: "/" },
          { label: t(idioma, "servicos"), href: "/servicos" },
          {
            label: t(idioma, "manutencao"),
            href: "/servicos/manutencao",
          },
          { label: t(idioma, titulo) },
        ]}
      />

      <div className="section-container py-8 sm:py-10">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <FormularioManutencao tipo={tipo} idioma={idioma} />
          </div>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-28">
            <div className="surface-muted p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-ink">
                {t(idioma, "servico_info_titulo")}
              </h2>
              <p className="mt-2 text-sm leading-6 text-grey-60">
                {t(idioma, "servico_info_texto")}
              </p>

              <ul className="mt-5 flex flex-col gap-2.5">
                {bullets.map((bullet) => (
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
            </div>

            <div className="surface-card flex flex-col gap-3 p-5 sm:p-6">
              <p className="text-sm font-semibold text-ink">
                {t(idioma, "apoio")}
              </p>
              <LocalizedClientLink href="/contact" className="btn-secondary">
                <MessageCircle size={16} />
                {t(idioma, "contacto")}
              </LocalizedClientLink>
              <a
                href={`tel:${t(idioma, "telefone_smbb").replace(/\s/g, "")}`}
                className="inline-flex items-center justify-center gap-2 text-sm font-medium text-brand-700 transition-colors hover:text-brand-800 focus-brand"
              >
                <Phone size={15} aria-hidden />
                {t(idioma, "telefone_smbb")}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
