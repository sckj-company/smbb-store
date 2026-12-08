import { LayoutGrid } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import HeroSmbb from "@modules/catalogo/components/hero-smbb"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export const metadata = {
  title: "Catálogo",
}

const categorias = [
  { texto: "extintores", handle: "extintores" },
  { texto: "suportes", handle: "suportes" },
  { texto: "acessorios", handle: "acessorios" },
  { texto: "sinalizacao", handle: "sinalizacao" },
] as const

export default async function CatalogoInfoPage() {
  const idioma = await getIdioma()

  return (
    <div className="min-h-screen bg-grey-5 pb-20">
      <HeroSmbb idioma={idioma} />

      <div className="mx-auto max-w-2xl px-4">
        <div className="mt-10">
          <div className="mb-4 flex items-center gap-2 font-semibold text-brand-700">
            <LayoutGrid size={20} />
            <h2>{t(idioma, "categorias")}</h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {categorias.map((categoria) => {
              const nome = t(idioma, categoria.texto)

              return (
                <LocalizedClientLink
                  key={categoria.handle}
                  href={`/categories/${categoria.handle}`}
                  className="flex items-center gap-3 rounded-xl border border-brand-100 bg-white p-3 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 font-bold text-brand-600">
                    {nome.charAt(0)}
                  </div>
                  <span className="text-sm font-medium leading-tight text-grey-70">
                    {nome}
                  </span>
                </LocalizedClientLink>
              )
            })}
          </div>
        </div>

        <div className="mt-8 mb-10">
          <LocalizedClientLink
            href="/catalogo"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-4 font-bold text-white shadow-md transition-colors hover:bg-brand-700"
          >
            <LayoutGrid size={20} />
            {t(idioma, "ver_catalogo")}
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}
