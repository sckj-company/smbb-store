import React, { Suspense } from "react"

import VariantImageGallery from "@modules/products/components/image-gallery/variant-image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductOnboardingCta from "@modules/products/components/product-onboarding-cta"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { notFound } from "next/navigation"
import { ChevronRight } from "lucide-react"
import { HttpTypes } from "@medusajs/types"
import { getIdioma } from "@lib/i18n/idioma"
import { t, tCategoria } from "@lib/i18n/dicionario"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
}

const ProductTemplate: React.FC<ProductTemplateProps> = async ({
  product,
  region,
  countryCode,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  const idioma = await getIdioma()
  const categoria = product.categories?.[0]
  const etiquetaCategoria = categoria
    ? tCategoria(idioma, categoria.handle ?? "", categoria.name ?? "")
    : null

  return (
    <>
      <div
        className="min-h-[65vh] bg-[#f7f9fc] pb-10"
        data-testid="product-container"
      >
        <div className="section-container pt-5 sm:pt-7">
          <nav
            aria-label={t(idioma, "navegacao_breadcrumb")}
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-grey-50"
          >
            <LocalizedClientLink
              href="/"
              className="rounded transition-colors hover:text-brand-700 focus-brand"
            >
              {t(idioma, "inicio")}
            </LocalizedClientLink>
            <ChevronRight size={13} className="text-grey-30" aria-hidden />
            <LocalizedClientLink
              href="/catalogo"
              className="rounded transition-colors hover:text-brand-700 focus-brand"
            >
              {t(idioma, "catalogo")}
            </LocalizedClientLink>
            {categoria && etiquetaCategoria && (
              <>
                <ChevronRight size={13} className="text-grey-30" aria-hidden />
                <LocalizedClientLink
                  href={`/categories/${categoria.handle}`}
                  className="rounded transition-colors hover:text-brand-700 focus-brand"
                >
                  {etiquetaCategoria}
                </LocalizedClientLink>
              </>
            )}
            <ChevronRight size={13} className="text-grey-30" aria-hidden />
            <span aria-current="page" className="line-clamp-1 text-grey-70">
              {product.title}
            </span>
          </nav>
        </div>

        <div className="section-container grid grid-cols-1 items-start gap-6 py-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(380px,0.85fr)] lg:gap-10 lg:py-8">
          <div className="min-w-0">
            <div className="surface-card p-3 sm:p-5">
              <VariantImageGallery product={product} />
            </div>
          </div>

          <aside className="surface-card flex min-w-0 flex-col gap-5 p-5 sm:p-7 lg:sticky lg:top-28">
            <ProductInfo product={product} />
            <ProductOnboardingCta />
            <ProductActions product={product} region={region} />
            <ProductTabs product={product} />
          </aside>
        </div>
      </div>

      <div
        className="border-t border-grey-20 bg-white"
        data-testid="related-products-container"
      >
        <div className="section-container py-12 sm:py-16">
          <Suspense fallback={<SkeletonRelatedProducts />}>
            <RelatedProducts product={product} countryCode={countryCode} />
          </Suspense>
        </div>
      </div>
    </>
  )
}

export default ProductTemplate
