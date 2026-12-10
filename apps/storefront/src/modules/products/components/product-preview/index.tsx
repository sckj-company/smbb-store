import { getProductPrice } from "@lib/util/get-product-price"
import { isVariantInStock } from "@lib/util/inventory"
import { getIdioma } from "@lib/i18n/idioma"
import { t, tCategoria } from "@lib/i18n/dicionario"
import { HttpTypes } from "@medusajs/types"
import ProductCard from "@modules/common/components/product-card"

export default async function ProductPreview({
  product,
  isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const idioma = await getIdioma()
  const { cheapestPrice } = getProductPrice({ product })
  const categoria = product.categories?.[0]
  const emStock = (product.variants ?? []).some(isVariantInStock)

  return (
    <ProductCard
      priority={isFeatured}
      outOfStockLabel={t(idioma, "sem_stock")}
      product={{
        id: product.id,
        title: product.title ?? "",
        handle: product.handle ?? product.id,
        image: product.thumbnail || product.images?.[0]?.url || "",
        price: cheapestPrice?.calculated_price ?? t(idioma, "sob_consulta"),
        priceNumber: cheapestPrice?.calculated_price_number ?? 0,
        inStock: emStock,
        categoryLabel: categoria
          ? tCategoria(idioma, categoria.handle ?? "", categoria.name ?? "")
          : undefined,
      }}
    />
  )
}
