import Image from "next/image"
import { ArrowRight, ArrowUpRight, Package } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import type { HomeCopy } from "@modules/home/content"

export type ShowcaseProduct = {
  id: string
  title: string
  handle: string
  image: string
  price: string | null
  category: string | null
}

export default function ProductShowcase({
  copy,
  products,
  fallbackPrice,
}: {
  copy: HomeCopy["products"]
  products: ShowcaseProduct[]
  fallbackPrice: string
}) {
  return (
    <section className="border-y border-grey-10 bg-[#f7f9fc] py-20 lg:py-28">
      <div className="section-container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-eyebrow">{copy.eyebrow}</p>
            <h2 className="section-title text-balance mt-3 max-w-2xl">
              {copy.title}
            </h2>
            <p className="section-description">{copy.description}</p>
          </div>
          <LocalizedClientLink
            href="/store"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-800 focus-brand"
          >
            {copy.cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </LocalizedClientLink>
        </div>

        {products.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-4 xsmall:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <LocalizedClientLink
                key={product.id}
                href={`/products/${product.handle}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-grey-10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl focus-brand"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-grey-5">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 512px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  {product.category ? (
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-700 shadow-sm ring-1 ring-brand-100">
                      {product.category}
                    </span>
                  ) : null}
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="line-clamp-2 text-sm font-semibold leading-6 text-ink sm:text-base">
                    {product.title}
                  </h3>
                  <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-grey-40">
                        {copy.from}
                      </span>
                      <span className="mt-0.5 block text-base font-semibold text-brand-700">
                        {product.price ?? fallbackPrice}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                      {copy.view}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </LocalizedClientLink>
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-grey-20 bg-white px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <Package className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-ink">
              {copy.emptyTitle}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-grey-50">
              {copy.emptyText}
            </p>
            <LocalizedClientLink
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-brand"
            >
              {copy.cta}
              <ArrowRight className="h-4 w-4" />
            </LocalizedClientLink>
          </div>
        )}
      </div>
    </section>
  )
}
