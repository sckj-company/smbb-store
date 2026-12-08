import QrCatalogo from "@modules/servicos/qr-catalogo"
import { getIdioma } from "@lib/i18n/idioma"

export const metadata = {
  title: "Venda",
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
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-2 border-l-4 border-brand-600 pl-4 text-3xl font-semibold text-ink">
        Venda
      </h1>
      <p className="mb-8 text-grey-60">
        Leia o QR Code para aceder ao catálogo de produtos organizado por
        categorias.
      </p>
      <QrCatalogo url={url} idioma={idioma} />
    </div>
  )
}