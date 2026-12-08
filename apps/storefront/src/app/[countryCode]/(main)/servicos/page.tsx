import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export const metadata = {
  title: "Serviços",
}

export default async function ServicosPage() {
  const idioma = await getIdioma()

  const servicos = [
    { titulo: "loja", texto: "venda_texto", href: "/servicos/venda" },
    {
      titulo: "manutencao",
      texto: "manutencao_texto",
      href: "/servicos/manutencao",
    },
  ] as const

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="mb-8 border-l-4 border-brand-600 pl-4 text-3xl font-semibold text-ink">
        {t(idioma, "servicos")}
      </h1>
      <div
        className="grid gap-6"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}
      >
        {servicos.map((s) => (
          <LocalizedClientLink
            key={s.href}
            href={s.href}
            className="brand-card block"
          >
            <h2 className="mb-2 text-xl font-semibold text-ink">
              {t(idioma, s.titulo)}
            </h2>
            <p className="text-grey-60">{t(idioma, s.texto)}</p>
          </LocalizedClientLink>
        ))}
      </div>
    </div>
  )
}