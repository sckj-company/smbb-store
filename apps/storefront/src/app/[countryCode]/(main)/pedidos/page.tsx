import PesquisaPedidos from "@modules/pedidos/pesquisa-pedidos"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export const metadata = {
  title: "Pedidos",
}

export default async function PedidosPage() {
  const idioma = await getIdioma()

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="mb-2 border-l-4 border-brand-600 pl-4 text-3xl font-semibold text-ink">
        {t(idioma, "pedidos")}
      </h1>
      <p className="mb-8 text-grey-60">{t(idioma, "pedidos_intro")}</p>
      <PesquisaPedidos idioma={idioma} />
    </div>
  )
}