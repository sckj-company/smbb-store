import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

export type ProductCardData = {
  id: string
  title: string
  handle: string
  image: string
  price: string
  priceNumber: number
  inStock?: boolean
  categoryLabel?: string
}

type ProductCardProps = {
  product: ProductCardData
  priority?: boolean
  outOfStockLabel?: string
}

/**
 * Cartão de produto partilhado por catálogo, produtos relacionados e
 * resultados de pesquisa. Sem dependências de servidor para poder ser usado
 * dentro de componentes cliente.
 */
export default function ProductCard({
  product,
  priority = false,
  outOfStockLabel,
}: ProductCardProps) {
  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-grey-20 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl focus-brand"
      data-testid="product-card"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-[#f6f9fd]">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.title}
            fill
            priority={priority}
            sizes="(max-width: 512px) 90vw, (max-width: 1024px) 45vw, 280px"
            className="object-contain p-5 transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-grey-40">
            SMBB
          </div>
        )}

        {product.inStock === false && outOfStockLabel && (
          <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
            {outOfStockLabel}
          </span>
        )}

        <span className="absolute right-3 top-3 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-white/95 text-brand-700 opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={16} />
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        {product.categoryLabel && (
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-600">
            {product.categoryLabel}
          </span>
        )}

        <h3 className="line-clamp-2 text-sm font-semibold leading-6 text-ink transition-colors group-hover:text-brand-700">
          {product.title}
        </h3>

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="text-base font-semibold text-brand-700">
            {product.price}
          </span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
