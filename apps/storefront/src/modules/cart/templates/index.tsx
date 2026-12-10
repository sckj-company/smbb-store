import ItemsTemplate from "./items"
import Summary from "./summary"
import EmptyCartMessage from "../components/empty-cart-message"
import { HttpTypes } from "@medusajs/types"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ArrowLeft, ShieldCheck } from "lucide-react"

const CartTemplate = async ({
  cart,
}: {
  cart: HttpTypes.StoreCart | null
  customer?: HttpTypes.StoreCustomer | null
}) => {
  const idioma = await getIdioma()
  const quantidade =
    cart?.items?.reduce((total, item) => total + item.quantity, 0) ?? 0

  return (
    <div className="min-h-[60vh] bg-[#f7f9fc] py-8 sm:py-12">
      <div className="section-container">
        <header className="mb-8">
          <p className="section-eyebrow">{t(idioma, "carrinho")}</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
            <h1 className="page-heading">{t(idioma, "carrinho")}</h1>
            {quantidade > 0 && (
              <p className="text-sm font-medium text-grey-50">
                {quantidade} {t(idioma, "artigos")}
              </p>
            )}
          </div>
          <p className="section-description">{t(idioma, "carrinho_hero_texto")}</p>
        </header>

        <div data-testid="cart-container">
          {cart?.items?.length ? (
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10">
              <div className="surface-card p-4 sm:p-6">
                <ItemsTemplate cart={cart} />
                <div className="mt-6 border-t border-grey-10 pt-4">
                  <LocalizedClientLink
                    href="/catalogo"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800 focus-brand"
                  >
                    <ArrowLeft size={15} />
                    {t(idioma, "continuar_a_comprar")}
                  </LocalizedClientLink>
                </div>
              </div>

              <div className="relative">
                <div className="sticky top-28 flex flex-col gap-4">
                  {cart.region && (
                    <div className="surface-elevated p-5 sm:p-6">
                      <Summary cart={cart} />
                    </div>
                  )}
                  <div className="surface-muted flex items-start gap-3 p-4 text-xs leading-5 text-grey-60">
                    <ShieldCheck
                      size={18}
                      className="mt-0.5 shrink-0 text-brand-600"
                      aria-hidden
                    />
                    {t(idioma, "pedido_orcamento_nota")}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <EmptyCartMessage />
          )}
        </div>
      </div>
    </div>
  )
}

export default CartTemplate
