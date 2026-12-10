import { retrieveCart } from "@lib/data/cart"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import { tituloPorProduto } from "@lib/i18n/titulos-carrinho"
import { HttpTypes } from "@medusajs/types"
import SolicitacaoForm from "@modules/solicitacao/solicitacao-form"
import PageHero from "@modules/common/components/page-hero"
import type { Metadata } from "next"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()

  return {
    title: t(idioma, "enviar_solicitacao"),
    description: t(idioma, "solicitacao_hero_texto"),
  }
}

export default async function SolicitacaoPage() {
  const idioma = await getIdioma()
  const cart = await retrieveCart()
  const items = cart?.items ?? []
  const vazio = !cart || items.length === 0
  const titulos = cart ? await tituloPorProduto(cart) : {}

  const moeda = (valor: number) =>
    new Intl.NumberFormat("pt-AO", {
      style: "currency",
      currency: (cart?.currency_code ?? "aoa").toUpperCase(),
    }).format(valor)

  const nomeDe = (item: HttpTypes.StoreCartLineItem) =>
    titulos[item.product_id ?? ""] ?? (item.product_title || item.title)

  const resumo =
    vazio || !cart
      ? ""
      : [
          ...items.map((item) => `${item.quantity} × ${nomeDe(item)}`),
          "",
          `Total: ${moeda(cart.total)}`,
        ].join("\n")

  return (
    <div className="min-h-screen bg-[#f7f9fc] pb-16">
      <PageHero
        eyebrow={t(idioma, "carrinho")}
        title={t(idioma, "enviar_solicitacao")}
        description={t(idioma, "solicitacao_hero_texto")}
        breadcrumbLabel={t(idioma, "navegacao_breadcrumb")}
        breadcrumbs={[
          { label: t(idioma, "inicio"), href: "/" },
          { label: t(idioma, "carrinho"), href: "/cart" },
          { label: t(idioma, "enviar_solicitacao") },
        ]}
      />

      <div className="section-container max-w-3xl py-8 sm:py-10">
        {!vazio && cart && (
          <div className="surface-card mb-6 p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-ink">
              {t(idioma, "resumo_carrinho")}
            </h2>
            <ul className="mt-4 divide-y divide-grey-10">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-4 py-2.5 text-sm"
                >
                  <span className="min-w-0 text-grey-70">
                    <span className="font-semibold text-ink">
                      {item.quantity} ×
                    </span>{" "}
                    {nomeDe(item)}
                  </span>
                  <span className="shrink-0 font-medium text-ink">
                    {moeda(item.total ?? 0)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between border-t border-grey-20 pt-4 text-base font-semibold text-ink">
              <span>{t(idioma, "total")}</span>
              <span className="text-brand-700">{moeda(cart.total)}</span>
            </div>
          </div>
        )}

        <SolicitacaoForm vazio={vazio} idioma={idioma} resumo={resumo} />
      </div>
    </div>
  )
}
