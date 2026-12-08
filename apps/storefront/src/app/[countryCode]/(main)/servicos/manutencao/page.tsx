import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export const metadata = {
  title: "Manutenção",
}

const opcoes = [
  {
    titulo: "recarga",
    texto: "recarga_texto",
    href: "/servicos/manutencao/recarga",
  },
  {
    titulo: "preventiva",
    texto: "preventiva_texto",
    href: "/servicos/manutencao/preventiva-corretiva",
  },
] as const

export default async function ManutencaoPage() {
  const idioma = await getIdioma()

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="mb-8 border-l-4 border-brand-600 pl-4 text-3xl font-semibold text-ink">
        {t(idioma, "manutencao")}
      </h1>
      <div
        className="grid gap-6"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}
      >
        {opcoes.map((o) => (
          <LocalizedClientLink
            key={o.href}
            href={o.href}
            className="brand-card block"
          >
            <h2 className="mb-2 text-xl font-semibold text-ink">
              {t(idioma, o.titulo)}
            </h2>
            <p className="text-grey-60">{t(idioma, o.texto)}</p>
          </LocalizedClientLink>
        ))}
      </div>
    </div>
  )
}