import Image from "next/image"
import { Clock, MapPin, Phone } from "lucide-react"

import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import { Text, clx } from "@modules/common/components/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const NOMES_FIXOS = {
  extintores: "extintores",
  suportes: "suportes",
  acessorios: "acessorios",
  sinalizacao: "sinalizacao",
} as const

export default async function Footer() {
  const idioma = await getIdioma()
  const [{ collections }, productCategories] = await Promise.all([
    listCollections({ fields: "id,handle,title" }),
    listCategories({
      fields:
        "id,name,handle,parent_category_id,category_children.id,category_children.name,category_children.handle",
    }),
  ])

  const nomeCategoria = (handle: string, nome: string) => {
    const chave = NOMES_FIXOS[handle as keyof typeof NOMES_FIXOS]
    return chave ? t(idioma, chave) : nome
  }

  const linksApoio = [
    { href: "/returns", texto: "politica_devolucao" },
    { href: "/terms", texto: "termos" },
    { href: "/privacy", texto: "privacidade" },
    { href: "/contact", texto: "contacto" },
  ] as const

  return (
    <footer className="w-full border-t border-brand-900 bg-ink text-white">
      <div className="content-container flex flex-col w-full">
        <div className="flex flex-col gap-y-8 xsmall:flex-row xsmall:gap-y-6 items-start justify-between py-12 small:py-20">
          <div>
            <LocalizedClientLink href="/" className="flex items-center">
              <span className="rounded-lg bg-white px-3 py-2">
                <Image
                  src="/logo.png"
                  alt="SMBB"
                  width={200}
                  height={65}
                  className="h-8 w-auto"
                />
              </span>
            </LocalizedClientLink>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {t(idioma, "sobre_smbb")}
            </p>
            <div className="mt-5 space-y-2 text-sm text-white/70">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <span className="whitespace-pre-line">
                  {t(idioma, "endereco_smbb")}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-brand-300" />
                {t(idioma, "telefone_smbb")}
              </p>
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <span className="whitespace-pre-line">
                  {t(idioma, "horario_smbb")}
                </span>
              </p>
            </div>
          </div>
          <div className="text-small-regular gap-10 md:gap-x-16 grid w-full grid-cols-1 xsmall:w-auto xsmall:grid-cols-2 xsmall:gap-y-8 sm:grid-cols-3">
            {productCategories && productCategories.length > 0 && (
              <div className="flex flex-col gap-y-2">
                <span className="text-sm font-semibold text-white">
                  {t(idioma, "categorias")}
                </span>
                <ul
                  className="grid grid-cols-1 gap-2"
                  data-testid="footer-categories"
                >
                  {productCategories.slice(0, 6).map((c) => {
                    if (c.parent_category_id) {
                      return null
                    }
                    return (
                      <li
                        className="flex flex-col gap-2 text-ui-fg-subtle txt-small"
                        key={c.id}
                      >
                        <LocalizedClientLink
                          className="text-brand-200 hover:text-white"
                          href={`/categories/${c.handle}`}
                          data-testid="category-link"
                        >
                          {nomeCategoria(c.handle, c.name)}
                        </LocalizedClientLink>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
            {collections && collections.length > 0 && (
              <div className="flex flex-col gap-y-2">
                <span className="text-sm font-semibold text-white">
                  {t(idioma, "colecoes")}
                </span>
                <ul
                  className={clx(
                    "grid grid-cols-1 gap-2 text-ui-fg-subtle txt-small",
                    { "grid-cols-2": (collections?.length || 0) > 3 }
                  )}
                >
                  {collections.slice(0, 6).map((c) => (
                    <li key={c.id}>
                      <LocalizedClientLink
                        className="text-brand-200 hover:text-white"
                        href={`/collections/${c.handle}`}
                      >
                        {c.title}
                      </LocalizedClientLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="flex flex-col gap-y-2">
              <span className="text-sm font-semibold text-white">
                {t(idioma, "apoio")}
              </span>
              <ul className="grid grid-cols-1 gap-y-2 text-ui-fg-subtle txt-small">
                {linksApoio.map((l) => (
                  <li key={l.href}>
                    <LocalizedClientLink
                      className="text-brand-200 hover:text-white"
                      href={l.href}
                    >
                      {t(idioma, l.texto)}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mb-0 flex w-full justify-between border-t border-white/10 py-6 text-brand-200/70">
          <Text className="txt-compact-small">
            © {new Date().getFullYear()} SMBB. {t(idioma, "direitos")}
          </Text>
        </div>
      </div>
    </footer>
  )
}