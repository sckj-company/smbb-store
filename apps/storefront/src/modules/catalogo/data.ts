import { listProducts } from "@lib/data/products"
import { getProductPrice } from "@lib/util/get-product-price"
import { isVariantInStock } from "@lib/util/inventory"
import { t, tCategoria, type Idioma } from "@lib/i18n/dicionario"

import type {
  CatalogoCategoria,
  CatalogoExplorerLabels,
  CatalogoProduto,
} from "./components/catalogo-explorer"

const IMAGEM_PADRAO =
  "https://ik.imagekit.io/5jv1qkibx/smbb-store/varios%20extintores.jpg"

const CATEGORIAS = [
  "extintores",
  "suportes",
  "acessorios",
  "sinalizacao",
] as const

const CAMPOS_PRODUTO =
  "*variants.calculated_price,+variants.inventory_quantity,*variants.images,*variants.options,+metadata,+tags,*categories"

export type CatalogoData = {
  produtos: CatalogoProduto[]
  categorias: CatalogoCategoria[]
  labels: CatalogoExplorerLabels
}

/**
 * Loads everything the catalog explorer needs for a given country/language.
 * Shared by the full catalog page and the QR landing page so both stay in sync.
 */
export async function getCatalogoData(
  countryCode: string,
  idioma: Idioma
): Promise<CatalogoData> {
  const { response } = await listProducts({
    countryCode,
    queryParams: {
      limit: 100,
      fields: CAMPOS_PRODUTO,
    },
  })

  const categorias: CatalogoCategoria[] = CATEGORIAS.map((handle) => ({
    id: handle,
    label: tCategoria(idioma, handle, handle),
  }))

  const rotuloPorCategoria = new Map(
    categorias.map((categoria) => [categoria.id, categoria.label])
  )

  const produtos: CatalogoProduto[] = response.products.map((produto) => {
    const preco = getProductPrice({ product: produto }).cheapestPrice

    const handles = (produto.categories ?? [])
      .map((categoria) => categoria.handle)
      .filter((handle): handle is string => Boolean(handle))
      .filter((handle) => rotuloPorCategoria.has(handle))

    const emStock = (produto.variants ?? []).some(isVariantInStock)

    return {
      id: produto.id,
      title: produto.title ?? "",
      handle: produto.handle ?? produto.id,
      image: produto.thumbnail || produto.images?.[0]?.url || IMAGEM_PADRAO,
      price: preco?.calculated_price ?? t(idioma, "sob_consulta"),
      priceNumber: preco?.calculated_price_number ?? 0,
      inStock: emStock,
      categoryLabel: handles[0] ? rotuloPorCategoria.get(handles[0]) : undefined,
      categories: handles,
      description:
        (produto as { description?: string | null }).description ?? undefined,
    }
  })

  const labels: CatalogoExplorerLabels = {
    searchPlaceholder: t(idioma, "pesquisar_produto"),
    searchLabel: t(idioma, "pesquisar_produto"),
    all: t(idioma, "todos"),
    sortLabel: t(idioma, "ordenar_por"),
    sortFeatured: t(idioma, "destaque"),
    sortPriceAsc: t(idioma, "preco_asc"),
    sortPriceDesc: t(idioma, "preco_desc"),
    sortName: t(idioma, "nome_az"),
    results: t(idioma, "resultados"),
    emptyTitle: t(idioma, "sem_resultados_titulo"),
    emptyDescription: t(idioma, "sem_resultados_texto"),
    clearFilters: t(idioma, "limpar_filtros"),
    outOfStock: t(idioma, "sem_stock"),
  }

  return { produtos, categorias, labels }
}
