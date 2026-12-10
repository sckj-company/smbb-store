"use client"

import Image from "next/image"
import { useState } from "react"

import { updateLineItem } from "@lib/data/cart"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"
import { HttpTypes } from "@medusajs/types"
import ErrorMessage from "@modules/checkout/components/error-message"
import DeleteButton from "@modules/common/components/delete-button"
import LineItemPrice from "@modules/common/components/line-item-price"
import LineItemUnitPrice from "@modules/common/components/line-item-unit-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Spinner from "@modules/common/icons/spinner"

type ItemProps = {
  item: HttpTypes.StoreCartLineItem
  type?: "full" | "preview"
  currencyCode: string
  titulo?: string
}

const Item = ({ item, type = "full", currencyCode, titulo }: ItemProps) => {
  const idioma = useIdioma()
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const changeQuantity = async (quantity: number) => {
    setError(null)
    setUpdating(true)

    await updateLineItem({
      lineId: item.id,
      quantity,
    })
      .catch((err) => {
        setError(err.message)
      })
      .finally(() => {
        setUpdating(false)
      })
  }

  // TODO: Update this to grab the actual max inventory
  const maxQtyFromInventory = 10
  const maxQuantity = item.variant?.manage_inventory ? 10 : maxQtyFromInventory

  const imagem =
    item.thumbnail || item.variant?.product?.images?.[0]?.url || null

  return (
    <div
      className="grid grid-cols-[80px_minmax(0,1fr)] items-start gap-4 py-4 first:pt-0 last:pb-0 sm:grid-cols-[96px_minmax(0,1fr)_auto] sm:items-center"
      data-testid="product-row"
    >
      <LocalizedClientLink
        href={`/products/${item.product_handle}`}
        className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border border-grey-20 bg-[#f6f9fd] transition-colors hover:border-brand-200 sm:h-24 sm:w-24"
      >
        {imagem ? (
          <Image
            src={imagem}
            alt={titulo ?? item.product_title ?? ""}
            fill
            sizes="96px"
            className="object-contain p-1.5"
          />
        ) : (
          <span className="text-[10px] text-grey-40">SMBB</span>
        )}
      </LocalizedClientLink>

      <div className="flex min-w-0 flex-col gap-1.5">
        <LocalizedClientLink
          href={`/products/${item.product_handle}`}
          className="line-clamp-2 text-sm font-semibold leading-5 text-ink transition-colors hover:text-brand-700 focus-brand"
          data-testid="product-title"
        >
          {titulo ?? item.product_title}
        </LocalizedClientLink>

        {item.variant?.title && item.variant.title !== "Default" && (
          <p className="text-xs text-grey-50" data-testid="product-variant">
            {item.variant.title}
          </p>
        )}

        <div className="text-sm text-grey-60">
          <LineItemUnitPrice
            item={item}
            style="tight"
            currencyCode={currencyCode}
          />
        </div>

        {type === "full" && (
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label
                htmlFor={`quantidade-${item.id}`}
                className="text-xs font-medium text-grey-50"
              >
                {t(idioma, "quantidade")}
              </label>
              <select
                id={`quantidade-${item.id}`}
                value={item.quantity}
                onChange={(event) =>
                  changeQuantity(parseInt(event.target.value))
                }
                className="field h-9 w-20 cursor-pointer py-1 text-sm"
                data-testid="product-select-button"
              >
                {Array.from(
                  { length: Math.min(maxQuantity, 10) },
                  (_, i) => (
                    <option value={i + 1} key={i}>
                      {i + 1}
                    </option>
                  )
                )}
              </select>
            </div>

            <DeleteButton id={item.id} className="text-xs">
              {t(idioma, "remover")}
            </DeleteButton>

            {updating && <Spinner />}
          </div>
        )}

        <ErrorMessage error={error} data-testid="product-error-message" />
      </div>

      <div className="col-start-2 flex items-center justify-end sm:col-auto">
        <span className="text-sm font-semibold text-ink">
          <LineItemPrice
            item={item}
            style="tight"
            currencyCode={currencyCode}
          />
        </span>
      </div>
    </div>
  )
}

export default Item
