import Image from "next/image"
import { ArrowRight, ArrowUpRight } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { clx } from "@modules/common/components/ui"
import type { HomeCategory, HomeCopy } from "@modules/home/content"

export type CategoryCard = HomeCategory & {
  image: string
}

export default function Categories({
  copy,
  items,
}: {
  copy: HomeCopy["categories"]
  items: CategoryCard[]
}) {
  return (
    <section className="relative bg-white py-20 lg:py-28">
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
            href="/catalogo"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-grey-20 bg-white px-5 py-3 text-sm font-semibold text-ink shadow-sm transition-colors hover:border-brand-200 hover:bg-brand-50 focus-brand"
          >
            {copy.cta}
            <ArrowRight className="h-4 w-4 text-brand-700 transition-transform group-hover:translate-x-1" />
          </LocalizedClientLink>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {items.map((item, index) => {
            const featured = index === 0
            const wide = index === 3

            return (
              <LocalizedClientLink
                key={item.handle}
                href={`/categories/${item.handle}`}
                className={clx(
                  "group relative flex flex-col justify-end overflow-hidden rounded-3xl border border-grey-10 bg-ink p-6 text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl focus-brand",
                  featured &&
                    "min-h-[340px] sm:col-span-2 lg:col-span-2 lg:row-span-2 lg:min-h-[520px]",
                  wide && "min-h-[230px] sm:col-span-2 lg:col-span-2",
                  !featured && !wide && "min-h-[230px]"
                )}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes={
                    featured
                      ? "(max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 1024px) 100vw, 25vw"
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/5" />
                <div className="absolute inset-0 bg-brand-900/0 transition-colors duration-300 group-hover:bg-brand-900/15" />

                <span className="absolute right-5 top-5 text-[11px] font-semibold tracking-[0.2em] text-white/55">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative">
                  <h3
                    className={clx(
                      "font-semibold tracking-tight",
                      featured ? "text-2xl sm:text-3xl" : "text-xl"
                    )}
                  >
                    {item.name}
                  </h3>
                  <p
                    className={clx(
                      "mt-2 leading-6 text-white/75",
                      featured ? "max-w-sm text-sm sm:text-base" : "text-sm"
                    )}
                  >
                    {item.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    {item.cta}
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25 transition-colors duration-200 group-hover:bg-brand-600 group-hover:ring-brand-500">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                </div>
              </LocalizedClientLink>
            )
          })}
        </div>
      </div>
    </section>
  )
}
