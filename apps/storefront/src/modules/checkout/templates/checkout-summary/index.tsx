"use client"

import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"
import DiscountCode from "@modules/checkout/components/discount-code"
import { HttpTypes } from "@medusajs/types"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

const CheckoutSummary = ({ cart }: { cart: HttpTypes.StoreCart }) => {
  const idioma = useIdioma()

  return (
    <div className="surface-card sticky top-20 flex flex-col">
      <div className="flex w-full flex-col p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-ink">
          {t(idioma, "resumo_carrinho")}
        </h2>
        <Divider className="my-5" />
        <ItemsPreviewTemplate cart={cart} />
        <Divider className="my-5" />
        <CartTotals totals={cart} />
        <div className="mt-5">
          <DiscountCode cart={cart} />
        </div>
      </div>
    </div>
  )
}

export default CheckoutSummary
