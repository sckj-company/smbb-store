"use client"

import { ArrowRight, Package } from "lucide-react"
import { useMemo } from "react"

import Thumbnail from "@modules/products/components/thumbnail"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { useIdioma } from "@lib/i18n/use-idioma"
import { localeDe, t, tEstadoEncomenda } from "@lib/i18n/dicionario"

type OrderCardProps = {
  order: HttpTypes.StoreOrder
}

const OrderCard = ({ order }: OrderCardProps) => {
  const idioma = useIdioma()

  const numberOfLines = useMemo(() => {
    return (
      order.items?.reduce((acc, item) => {
        return acc + item.quantity
      }, 0) ?? 0
    )
  }, [order])

  const data = new Date(order.created_at).toLocaleDateString(localeDe(idioma), {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })

  return (
    <article
      className="surface-card flex flex-col gap-4 p-5"
      data-testid="order-card"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-grey-50">
            {t(idioma, "numero_pedido")}
          </p>
          <p
            className="mt-1 text-lg font-semibold text-ink"
            data-testid="order-display-id"
          >
            #{order.display_id}
          </p>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700">
          <Package size={14} aria-hidden />
          {tEstadoEncomenda(idioma, order.fulfillment_status)}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-grey-60">
        <span data-testid="order-created-at">{data}</span>
        <span aria-hidden className="text-grey-30">
          •
        </span>
        <span className="font-medium text-ink" data-testid="order-amount">
          {convertToLocale({
            amount: order.total,
            currency_code: order.currency_code,
          })}
        </span>
        <span aria-hidden className="text-grey-30">
          •
        </span>
        <span>
          {numberOfLines} {t(idioma, "artigos")}
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        {order.items?.slice(0, 4).map((item) => (
          <div
            key={item.id}
            className="flex w-16 flex-col gap-1.5"
            data-testid="order-item"
          >
            <Thumbnail thumbnail={item.thumbnail} images={[]} size="square" />
            <p
              className="line-clamp-2 text-[11px] leading-tight text-grey-60"
              data-testid="item-title"
            >
              {item.title}
              <span className="text-grey-40" data-testid="item-quantity">
                {" "}
                ×{item.quantity}
              </span>
            </p>
          </div>
        ))}
      </div>

      <div className="flex justify-end border-t border-grey-10 pt-3">
        <LocalizedClientLink
          href={`/account/orders/details/${order.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800 focus-brand"
          data-testid="order-details-link"
        >
          {t(idioma, "ver_detalhes")}
          <ArrowRight size={15} aria-hidden />
        </LocalizedClientLink>
      </div>
    </article>
  )
}

export default OrderCard
