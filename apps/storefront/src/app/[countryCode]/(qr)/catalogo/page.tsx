import { ShoppingCart } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CatalogoScroll, {
  type CategoriaCatalogo,
  type ProdutoCatalogo,
} from "@modules/catalogo/components/catalogo-scroll"
import HeroSmbb from "@modules/catalogo/components/hero-smbb"
import PesquisaCatalogo from "@modules/catalogo/components/pesquisa-catalogo"
import { getIdioma } from "@lib/i18n/idioma"
import { t, tCategoria } from "@lib/i18n/dicionario"
import { listProducts } from "@lib/data/products"
import { getProductPrice } from "@lib/util/get-product-price"

export const metadata = {
  title: "Catálogo",
}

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

type Props = {
  params: Promise<{ countryCode: string }>
  searchParams: Promise<{ q?: string | string[] }>
}

export default async function CatalogoPage(props: Props) {
  const { countryCode } = await props.params
  const searchParams = await props.searchParams
  const idioma = await getIdioma()

  const termo =
    typeof searchParams.q === "string" ? searchParams.q.trim() : ""

  const { response } = await listProducts({
    countryCode,
    queryParams: {
      limit: 100,
      fields: CAMPOS_PRODUTO,
      ...(termo ? { q: termo } : {}),
    },
  })

  const porCategoria = new Map<string, ProdutoCatalogo[]>(
    CATEGORIAS.map((handle) => [handle, []])
  )

  for (const produto of response.products) {
    const preco = getProductPrice({
      product: produto,
    }).cheapestPrice?.calculated_price

    const item: ProdutoCatalogo = {
      id: produto.id,
      nome: produto.title ?? "",
      preco: preco ?? t(idioma, "sob_consulta"),
      imagem:
        produto.thumbnail || produto.images?.[0]?.url || IMAGEM_PADRAO,
      handle: produto.handle ?? produto.id,
    }

    const handles = (produto.categories ?? [])
      .map((categoria) => categoria.handle)
      .filter((handle): handle is string => Boolean(handle))

    for (const handle of handles) {
      porCategoria.get(handle)?.push(item)
    }
  }

  const categorias: CategoriaCatalogo[] = CATEGORIAS.map((handle) => ({
    id: handle,
    nome: tCategoria(idioma, handle, handle),
    produtos: porCategoria.get(handle) ?? [],
  }))

  return (
    <div className="relative min-h-screen bg-grey-5 pb-40">
      <HeroSmbb idioma={idioma} largura="max-w-6xl">
        <div className="mt-6">
          <div className="sticky top-4 z-20">
            <PesquisaCatalogo
              inicial={termo}
              placeholder={t(idioma, "pesquisar_produto")}
              rotulo={t(idioma, "pesquisar_produto")}
            />
          </div>

          <div className="mt-6">
            <CatalogoScroll
              categorias={categorias}
              rotuloMenu={t(idioma, "menu")}
              semProdutos={t(idioma, "sem_produtos")}
            />
          </div>
        </div>
      </HeroSmbb>

      <div className="pointer-events-none fixed inset-x-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 px-4">
        <div className="pointer-events-auto mx-auto max-w-md">
          <LocalizedClientLink
            href="/cart"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3.5 text-white shadow-lg transition-colors hover:bg-brand-700"
          >
            <ShoppingCart size={18} />
            <span className="text-sm font-semibold">
              {t(idioma, "ver_carrinho")}
            </span>
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}
