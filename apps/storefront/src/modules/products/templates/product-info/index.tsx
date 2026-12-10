import { HttpTypes } from "@medusajs/types"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { getIdioma } from "@lib/i18n/idioma"
import { t, tCategoria } from "@lib/i18n/dicionario"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = async ({ product }: ProductInfoProps) => {
  const idioma = await getIdioma()
  const categoria = product.categories?.[0]
  const etiquetaCategoria = categoria
    ? tCategoria(idioma, categoria.handle ?? "", categoria.name ?? "")
    : product.collection?.title

  return (
    <div id="product-info" className="flex flex-col gap-3">
      {etiquetaCategoria && (
        <LocalizedClientLink
          href={
            categoria
              ? `/categories/${categoria.handle}`
              : `/collections/${product.collection?.handle}`
          }
          className="eyebrow transition-colors hover:text-brand-800 focus-brand"
        >
          {etiquetaCategoria}
        </LocalizedClientLink>
      )}

      <h1
        className="text-2xl font-semibold leading-tight tracking-tight text-ink text-balance sm:text-3xl"
        data-testid="product-title"
      >
        {product.title}
      </h1>

      {product.description && (
        <p
          className="prose-smbb whitespace-pre-line"
          data-testid="product-description"
        >
          {product.description}
        </p>
      )}

      <p className="text-xs font-medium text-grey-40">
        {t(idioma, "smbb_descricao")}
      </p>
    </div>
  )
}

export default ProductInfo
