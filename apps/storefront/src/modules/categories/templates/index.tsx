import { notFound } from "next/navigation"
import { Suspense } from "react"

import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import PaginatedProducts from "@modules/store/templates/paginated-products"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"
import { OptionValueIds } from "@lib/util/product-option-filters"
import { getIdioma } from "@lib/i18n/idioma"
import { t, tCategoria } from "@lib/i18n/dicionario"

export default async function CategoryTemplate({
  category,
  sortBy,
  page,
  countryCode,
  optionValueIds,
}: {
  category: HttpTypes.StoreProductCategory
  sortBy?: SortOptions
  page?: string
  countryCode: string
  optionValueIds?: OptionValueIds
}) {
  const idioma = await getIdioma()
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  if (!category || !countryCode) notFound()

  const parents = [] as HttpTypes.StoreProductCategory[]

  const getParents = (category: HttpTypes.StoreProductCategory) => {
    if (category.parent_category) {
      parents.push(category.parent_category)
      getParents(category.parent_category)
    }
  }

  getParents(category)

  return (
    <div className="min-h-screen bg-grey-5 py-8 sm:py-12">
      <div
        className="content-container flex flex-col gap-6 small:flex-row small:items-start"
        data-testid="category-container"
      >
        <RefinementList
          sortBy={sort}
          data-testid="sort-by-container"
          hideOptionsPicker
        />
        <div className="min-w-0 w-full">
          <header className="mb-6 rounded-2xl border border-grey-20 bg-white p-5 shadow-sm sm:p-8">
            {parents.length > 0 && (
              <nav
                aria-label={t(idioma, "navegacao_breadcrumb")}
                className="mb-4 flex flex-wrap items-center gap-2 text-sm text-grey-50"
              >
                {[...parents].reverse().map((parent) => (
                  <span key={parent.id} className="flex items-center gap-2">
                    <LocalizedClientLink
                      className="transition-colors hover:text-brand-700"
                      href={`/categories/${parent.handle}`}
                    >
                      {tCategoria(idioma, parent.handle, parent.name)}
                    </LocalizedClientLink>
                    <span aria-hidden="true">/</span>
                  </span>
                ))}
              </nav>
            )}
            <h1
              className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
              data-testid="category-page-title"
            >
              {tCategoria(idioma, category.handle, category.name)}
            </h1>
            {category.description && (
              <p className="mt-3 max-w-2xl text-sm leading-6 text-grey-60 sm:text-base">
                {category.description}
              </p>
            )}
            {category.category_children &&
              category.category_children.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.category_children.map((child) => (
                    <li key={child.id}>
                      <LocalizedClientLink
                        href={`/categories/${child.handle}`}
                        className="inline-flex min-h-10 items-center rounded-full border border-brand-100 bg-brand-50 px-4 py-2 text-sm font-medium text-brand-800 transition-colors hover:border-brand-300 hover:bg-brand-100"
                      >
                        {tCategoria(idioma, child.handle, child.name)}
                      </LocalizedClientLink>
                    </li>
                  ))}
                </ul>
              )}
          </header>
          <div className="rounded-2xl border border-grey-20 bg-white p-4 shadow-sm sm:p-6">
            <Suspense
              fallback={
                <SkeletonProductGrid
                  numberOfProducts={category.products?.length ?? 8}
                />
              }
            >
              <PaginatedProducts
                sortBy={sort}
                page={pageNumber}
                categoryId={category.id}
                countryCode={countryCode}
                optionValueIds={optionValueIds}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}