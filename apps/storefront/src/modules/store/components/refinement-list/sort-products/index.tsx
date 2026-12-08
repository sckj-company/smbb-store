"use client"

import FilterRadioGroup from "@modules/common/components/filter-radio-group"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

export type SortOptions = "price_asc" | "price_desc" | "created_at"

type SortProductsProps = {
  sortBy: SortOptions
  setQueryParams: (name: string, value: string) => void
  "data-testid"?: string
}

const SortProducts = ({
  "data-testid": dataTestId,
  sortBy,
  setQueryParams,
}: SortProductsProps) => {
  const idioma = useIdioma()

  const sortOptions = [
    { value: "created_at", label: t(idioma, "mais_recentes") },
    { value: "price_asc", label: t(idioma, "preco_asc") },
    { value: "price_desc", label: t(idioma, "preco_desc") },
  ]

  const handleChange = (value: string) => {
    setQueryParams("sortBy", value as SortOptions)
  }

  return (
    <FilterRadioGroup
      title={t(idioma, "ordenar_por")}
      items={sortOptions}
      value={sortBy}
      handleChange={handleChange}
      data-testid={dataTestId}
    />
  )
}

export default SortProducts