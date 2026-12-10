import repeat from "@lib/util/repeat"
import { HttpTypes } from "@medusajs/types"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import { tituloPorProduto } from "@lib/i18n/titulos-carrinho"

import Item from "@modules/cart/components/item"

type ItemsTemplateProps = {
  cart?: HttpTypes.StoreCart
}

const ItemsTemplate = async ({ cart }: ItemsTemplateProps) => {
  const idioma = await getIdioma()
  const items = cart?.items
  const titulos = cart ? await tituloPorProduto(cart) : {}

  return (
    <div>
      <div className="hidden border-b border-grey-20 pb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-grey-40 sm:grid sm:grid-cols-[96px_minmax(0,1fr)_auto] sm:gap-4">
        <span aria-hidden />
        <span>{t(idioma, "item")}</span>
        <span className="text-right">{t(idioma, "total")}</span>
      </div>

      <div className="divide-y divide-grey-10">
        {items
          ? [...items]
              .sort((a, b) => {
                return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
              })
              .map((item) => (
                <Item
                  key={item.id}
                  item={item}
                  currencyCode={cart?.currency_code ?? ""}
                  titulo={titulos[item.product_id ?? ""]}
                />
              ))
          : repeat(3).map((i) => (
              <div
                key={i}
                className="grid grid-cols-[80px_minmax(0,1fr)] items-center gap-4 py-4 sm:grid-cols-[96px_minmax(0,1fr)]"
              >
                <div className="h-20 w-20 animate-pulse rounded-xl bg-grey-10 sm:h-24 sm:w-24" />
                <div className="flex flex-col gap-2">
                  <div className="h-4 w-40 animate-pulse rounded bg-grey-10" />
                  <div className="h-4 w-24 animate-pulse rounded bg-grey-10" />
                </div>
              </div>
            ))}
      </div>
    </div>
  )
}

export default ItemsTemplate
