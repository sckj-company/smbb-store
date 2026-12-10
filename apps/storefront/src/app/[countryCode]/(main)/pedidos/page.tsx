import PageHero from "@modules/common/components/page-hero"
import PesquisaPedidos from "@modules/pedidos/pesquisa-pedidos"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import type { Metadata } from "next"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()

  return {
    title: t(idioma, "pedidos"),
    description: t(idioma, "pedidos_intro"),
  }
}

export default async function PedidosPage() {
  const idioma = await getIdioma()

  return (
    <div className="min-h-screen bg-[#f7f9fc] pb-16">
      <PageHero
        eyebrow={t(idioma, "apoio")}
        title={t(idioma, "pedidos")}
        description={t(idioma, "pedidos_intro")}
        breadcrumbLabel={t(idioma, "navegacao_breadcrumb")}
        breadcrumbs={[
          { label: t(idioma, "inicio"), href: "/" },
          { label: t(idioma, "pedidos") },
        ]}
      />

      <div className="section-container max-w-5xl py-8 sm:py-10">
        <PesquisaPedidos idioma={idioma} />
      </div>
    </div>
  )
}
