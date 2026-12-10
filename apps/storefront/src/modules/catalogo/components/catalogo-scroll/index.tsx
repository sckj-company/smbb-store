"use client"

import Image from "next/image"
import { Plus } from "lucide-react"
import { useMemo } from "react"

import { useActiveCategory } from "@hooks/useActiveCategory"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export type ProdutoCatalogo = {
  id: string
  nome: string
  preco: string
  imagem: string
  handle: string
}

export type CategoriaCatalogo = {
  id: string
  nome: string
  produtos: ProdutoCatalogo[]
}

export default function CatalogoScroll({
  categorias,
  rotuloMenu,
  semProdutos,
}: {
  categorias: CategoriaCatalogo[]
  rotuloMenu: string
  semProdutos: string
}) {
  const categoryIds = useMemo(
    () => categorias.map((categoria) => categoria.id),
    [categorias]
  )
  const activeCategory = useActiveCategory(categoryIds)

  const scrollToCategory = (id: string) => {
    const element = document.getElementById(`category-${id}`)
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100
      window.scrollTo({ top: y, behavior: "smooth" })
    }
  }

  const classeMenu = (ativo: boolean) =>
    `min-h-11 w-full rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors ${
      ativo
        ? "bg-brand-600 text-white shadow-md"
        : "text-grey-60 hover:bg-brand-50 hover:text-brand-700"
    }`

  return (
    <div className="flex w-full flex-col items-start gap-6 small:flex-row">
      <aside className="sticky top-24 z-10 hidden w-full flex-shrink-0 small:block small:w-64">
        <div className="rounded-xl border border-brand-100 bg-white p-4 shadow-sm">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-grey-40">
            {rotuloMenu}
          </h3>
          <ul className="space-y-2">
            {categorias.map((categoria) => (
              <li key={categoria.id}>
                <button
                  type="button"
                  onClick={() => scrollToCategory(categoria.id)}
                  className={classeMenu(activeCategory === categoria.id)}
                >
                  {categoria.nome}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <nav
        aria-label={rotuloMenu}
        className="no-scrollbar sticky top-20 z-20 -mx-4 flex w-screen gap-2 overflow-x-auto border-y border-grey-20 bg-white/95 px-4 py-3 backdrop-blur small:hidden"
      >
        {categorias.map((categoria) => (
          <button
            key={categoria.id}
            type="button"
            onClick={() => scrollToCategory(categoria.id)}
            aria-current={activeCategory === categoria.id ? "location" : undefined}
            className={`min-h-10 shrink-0 rounded-full px-4 text-sm font-medium transition-colors ${
              activeCategory === categoria.id
                ? "bg-brand-700 text-white"
                : "bg-grey-5 text-grey-60 hover:bg-brand-50 hover:text-brand-700"
            }`}
          >
            {categoria.nome}
          </button>
        ))}
      </nav>

      <div className="w-full min-w-0 flex-1 space-y-10">
        {categorias.map((categoria) => (
          <section
            key={categoria.id}
            id={`category-${categoria.id}`}
            className="scroll-mt-36"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
                <span className="inline-block h-5 w-1.5 rounded-full bg-brand-600" />
                {categoria.nome}
              </h2>
            </div>

            {categoria.produtos.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 xsmall:grid-cols-2 small:grid-cols-3">
                {categoria.produtos.map((produto) => (
                  <LocalizedClientLink
                    key={produto.id}
                    href={`/products/${produto.handle}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-grey-20 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg focus-brand"
                  >
                    <div className="relative aspect-[4/3] w-full bg-grey-5">
                      <Image
                        src={produto.imagem}
                        alt={produto.nome}
                        fill
                        className="object-contain p-5 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <h3 className="mb-1 line-clamp-2 text-sm font-semibold text-ink">
                          {produto.nome}
                        </h3>
                        <p className="text-sm font-bold text-brand-700">
                          {produto.preco}
                        </p>
                      </div>
                      <div className="mt-3 flex justify-end">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-white shadow-sm transition-colors group-hover:bg-brand-700">
                          <Plus size={18} />
                        </span>
                      </div>
                    </div>
                  </LocalizedClientLink>
                ))}
              </div>
            ) : (
              <p className="rounded-xl border border-brand-100 bg-white p-8 text-center text-grey-60">
                {semProdutos}
              </p>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
