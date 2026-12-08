import { retrieveCart } from "@lib/data/cart"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import { tituloPorProduto } from "@lib/i18n/titulos-carrinho"
import { HttpTypes } from "@medusajs/types"
import SolicitacaoForm from "@modules/solicitacao/solicitacao-form"

export const metadata = {
  title: "Enviar solicitação",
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
    <div className="max-w-xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-semibold mb-8">
        {t(idioma, "enviar_solicitacao")}
      </h1>

      {!vazio && cart && (
        <div className="brand-card mb-6">
          <h2 className="text-lg font-semibold mb-4">
            {t(idioma, "resumo_carrinho")}
          </h2>
          <ul className="mb-4">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between py-1">
                <span>
                  {item.quantity} × {nomeDe(item)}
                </span>
                <span>{moeda(item.total ?? 0)}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between border-t pt-4 font-semibold">
            <span>{t(idioma, "total")}</span>
            <span>{moeda(cart.total)}</span>
          </div>
        </div>
      )}

      <SolicitacaoForm vazio={vazio} idioma={idioma} resumo={resumo} />
    </div>
  )
}