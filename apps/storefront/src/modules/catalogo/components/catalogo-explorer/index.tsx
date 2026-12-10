"use client"

import { useMemo, useState } from "react"
import { LayoutGrid, PackageSearch, Search, X } from "lucide-react"

import ProductCard, {
  type ProductCardData,
} from "@modules/common/components/product-card"

export type CatalogoProduto = ProductCardData & {
  description?: string
  categories: string[]
}

export type CatalogoCategoria = {
  id: string
  label: string
}

export type CatalogoExplorerLabels = {
  searchPlaceholder: string
  searchLabel: string
  all: string
  sortLabel: string
  sortFeatured: string
  sortPriceAsc: string
  sortPriceDesc: string
  sortName: string
  results: string
  emptyTitle: string
  emptyDescription: string
  clearFilters: string
  outOfStock: string
}

type Ordem = "destaque" | "preco_asc" | "preco_desc" | "nome"

const TODOS = "todos"

export default function CatalogoExplorer({
  produtos,
  categorias,
  labels,
}: {
  produtos: CatalogoProduto[]
  categorias: CatalogoCategoria[]
  labels: CatalogoExplorerLabels
}) {
  const [termo, setTermo] = useState("")
  const [categoriaAtiva, setCategoriaAtiva] = useState<string>(TODOS)
  const [ordem, setOrdem] = useState<Ordem>("destaque")

  const contagens = useMemo(() => {
    const mapa = new Map<string, number>()
    for (const produto of produtos) {
      for (const id of produto.categories) {
        mapa.set(id, (mapa.get(id) ?? 0) + 1)
      }
    }
    return mapa
  }, [produtos])

  const filtrados = useMemo(() => {
    const busca = termo.trim().toLowerCase()

    const lista = produtos.filter((produto) => {
      const correspondeCategoria =
        categoriaAtiva === TODOS || produto.categories.includes(categoriaAtiva)
      if (!correspondeCategoria) return false

      if (!busca) return true

      return (
        produto.title.toLowerCase().includes(busca) ||
        (produto.description?.toLowerCase().includes(busca) ?? false) ||
        produto.handle.toLowerCase().includes(busca) ||
        (produto.categoryLabel?.toLowerCase().includes(busca) ?? false) ||
        produto.categories.some((categoria) =>
          categoria.toLowerCase().includes(busca)
        )
      )
    })

    switch (ordem) {
      case "preco_asc":
        return [...lista].sort((a, b) => a.priceNumber - b.priceNumber)
      case "preco_desc":
        return [...lista].sort((a, b) => b.priceNumber - a.priceNumber)
      case "nome":
        return [...lista].sort((a, b) =>
          a.title.localeCompare(b.title, undefined, { sensitivity: "base" })
        )
      default:
        return lista
    }
  }, [produtos, termo, categoriaAtiva, ordem])

  const temFiltros = termo.trim() !== "" || categoriaAtiva !== TODOS

  const limpar = () => {
    setTermo("")
    setCategoriaAtiva(TODOS)
    setOrdem("destaque")
  }

  const etiquetasCategoria = [
    { id: TODOS, label: labels.all, count: produtos.length },
    ...categorias.map((categoria) => ({
      id: categoria.id,
      label: categoria.label,
      count: contagens.get(categoria.id) ?? 0,
    })),
  ]

  return (
    <div>
      <div className="surface-elevated p-4 sm:p-5">
        <div className="flex flex-col gap-3 medium:flex-row medium:items-center">
          <form
            role="search"
            onSubmit={(event) => event.preventDefault()}
            className="relative flex flex-1 items-center"
          >
            <Search
              size={18}
              className="pointer-events-none absolute left-4 text-grey-40"
              aria-hidden
            />
            <input
              type="search"
              value={termo}
              onChange={(event) => setTermo(event.target.value)}
              placeholder={labels.searchPlaceholder}
              aria-label={labels.searchLabel}
              autoComplete="off"
              className="field h-12 pl-11 pr-11"
            />
            {termo && (
              <button
                type="button"
                onClick={() => setTermo("")}
                aria-label={labels.clearFilters}
                className="absolute right-3 flex h-7 w-7 items-center justify-center rounded-full text-grey-40 transition-colors hover:bg-grey-10 hover:text-ink focus-brand"
              >
                <X size={15} />
              </button>
            )}
          </form>

          <div className="flex items-center gap-3">
            <label
              htmlFor="catalogo-ordem"
              className="hidden shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-wide text-grey-50 xsmall:flex"
            >
              <LayoutGrid size={15} className="text-brand-600" aria-hidden />
              {labels.sortLabel}
            </label>
            <select
              id="catalogo-ordem"
              value={ordem}
              onChange={(event) => setOrdem(event.target.value as Ordem)}
              className="field h-12 w-full cursor-pointer pr-9 medium:w-64"
              aria-label={labels.sortLabel}
            >
              <option value="destaque">{labels.sortFeatured}</option>
              <option value="preco_asc">{labels.sortPriceAsc}</option>
              <option value="preco_desc">{labels.sortPriceDesc}</option>
              <option value="nome">{labels.sortName}</option>
            </select>
          </div>
        </div>

        <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pb-1">
          {etiquetasCategoria.map((categoria) => {
            const ativo = categoriaAtiva === categoria.id
            return (
              <button
                key={categoria.id}
                type="button"
                onClick={() => setCategoriaAtiva(categoria.id)}
                aria-pressed={ativo}
                className={`chip ${ativo ? "chip-active" : ""}`}
              >
                {categoria.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                    ativo
                      ? "bg-white/20 text-white"
                      : "bg-grey-10 text-grey-60"
                  }`}
                >
                  {categoria.count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-grey-60">
          {labels.results.replace("{count}", String(filtrados.length))}
        </p>
        {temFiltros && (
          <button
            type="button"
            onClick={limpar}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-50 focus-brand"
          >
            <X size={14} />
            {labels.clearFilters}
          </button>
        )}
      </div>

      {filtrados.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-4 xsmall:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {filtrados.map((produto, index) => (
            <ProductCard
              key={produto.id}
              product={produto}
              priority={index < 4}
              outOfStockLabel={labels.outOfStock}
            />
          ))}
        </div>
      ) : (
        <div className="surface-muted mt-4 flex flex-col items-center gap-3 px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm">
            <PackageSearch size={26} />
          </span>
          <h3 className="text-base font-semibold text-ink">
            {labels.emptyTitle}
          </h3>
          <p className="max-w-sm text-sm text-grey-60">
            {labels.emptyDescription}
          </p>
          <button
            type="button"
            onClick={limpar}
            className="btn-secondary mt-2"
          >
            {labels.clearFilters}
          </button>
        </div>
      )}
    </div>
  )
}
