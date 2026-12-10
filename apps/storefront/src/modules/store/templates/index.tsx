"use client"

import type { SearchClient } from "instantsearch.js"
import { Configure, InstantSearch } from "react-instantsearch"

import { PRODUCT_INDEX_NAME, searchClient } from "@lib/search-client"
import StoreHits from "@modules/store/components/store-hits"
import StoreRefinements from "@modules/store/components/store-refinements"
import StoreSearchBox from "@modules/store/components/store-search-box"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

const PRODUCT_LIMIT = 12

const StoreTemplate = ({ currencyCode }: { currencyCode: string }) => {
  const idioma = useIdioma()

  return (
    <div className="min-h-screen bg-grey-5 py-8 sm:py-12">
      <div className="content-container" data-testid="category-container">
        <div className="mb-8 rounded-2xl border border-grey-20 bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-8">
          <p className="brand-eyebrow">{t(idioma, "catalogo")}</p>
          <h1
            className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            data-testid="store-page-title"
          >
            {t(idioma, "catalogo")}
          </h1>
        </div>

        <InstantSearch
          indexName={PRODUCT_INDEX_NAME}
          searchClient={searchClient as unknown as SearchClient}
          routing
          future={{ preserveSharedStateOnUnmount: true }}
        >
          <Configure hitsPerPage={PRODUCT_LIMIT} />
          <div className="flex flex-col gap-6 small:flex-row small:items-start">
            <StoreRefinements currencyCode={currencyCode} />
            <div className="w-full min-w-0 rounded-2xl border border-grey-20 bg-white p-4 shadow-sm sm:p-6">
              <StoreSearchBox />
              <StoreHits
                hitsPerPage={PRODUCT_LIMIT}
                currencyCode={currencyCode}
              />
            </div>
          </div>
        </InstantSearch>
      </div>
    </div>
  )
}

export default StoreTemplate
