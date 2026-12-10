"use client"

import { clx } from "@modules/common/components/ui"

import { getProductPrice } from "@lib/util/get-product-price"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"
import { HttpTypes } from "@medusajs/types"

export default function ProductPrice({
  product,
  variant,
}: {
  product: HttpTypes.StoreProduct
  variant?: HttpTypes.StoreProductVariant
}) {
  const idioma = useIdioma()
  const { cheapestPrice, variantPrice } = getProductPrice({
    product,
    variantId: variant?.id,
  })

  const selectedPrice = variant ? variantPrice : cheapestPrice

  if (!selectedPrice) {
    return <div className="block h-9 w-32 animate-pulse rounded-lg bg-brand-50" />
  }

  return (
    <div className="flex flex-wrap items-end gap-3">
      <span className="flex flex-wrap items-baseline gap-2">
        {!variant && (
          <span className="text-xs font-medium uppercase tracking-wide text-grey-50">
            {t(idioma, "desde")}
          </span>
        )}
        <span
          className={clx(
            "text-3xl font-semibold tracking-tight text-brand-700",
            {
              "text-brand-800": selectedPrice.price_type === "sale",
            }
          )}
          data-testid="product-price"
          data-value={selectedPrice.calculated_price_number}
        >
          {selectedPrice.calculated_price}
        </span>
      </span>

      {selectedPrice.price_type === "sale" && (
        <span className="flex items-center gap-2">
          <span
            className="text-sm text-grey-40 line-through"
            data-testid="original-product-price"
            data-value={selectedPrice.original_price_number}
          >
            {selectedPrice.original_price}
          </span>
          <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700">
            -{selectedPrice.percentage_diff}%
          </span>
        </span>
      )}
    </div>
  )
}
