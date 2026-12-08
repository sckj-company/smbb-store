import Image from "next/image"
import { Suspense } from "react"

import { ShoppingCart } from "@medusajs/icons"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import SeletorIdioma from "@modules/idioma/seletor-idioma"
import CartButton from "@modules/layout/components/cart-button"
import Search from "@modules/layout/components/search"
import SideMenu from "@modules/layout/components/side-menu"

export default async function Nav() {
  const idioma = await getIdioma()

  return (
    <div className="sticky top-0 inset-x-0 z-50 group">
      <header className="relative h-16 mx-auto border-b duration-200 bg-brand-50 border-brand-100">
        <nav className="content-container txt-xsmall-plus text-ui-fg-subtle flex items-center justify-between w-full h-full text-small-regular">
          <div className="flex-1 basis-0 h-full flex items-center gap-x-2 small:gap-x-6">
            <div className="h-full">
              <SideMenu />
            </div>
            <div className="hidden small:flex items-center gap-x-6 h-full">
              <LocalizedClientLink
                className="hover:text-brand-700 hover:underline decoration-brand-600 underline-offset-4"
                href="/"
                data-testid="nav-home-link"
              >
                {t(idioma, "inicio")}
              </LocalizedClientLink>
              <LocalizedClientLink
                className="hover:text-brand-700 hover:underline decoration-brand-600 underline-offset-4"
                href="/servicos"
                data-testid="nav-services-link"
              >
                {t(idioma, "servicos")}
              </LocalizedClientLink>
              <LocalizedClientLink
                className="hover:text-brand-700 hover:underline decoration-brand-600 underline-offset-4"
                href="/pedidos"
                data-testid="nav-orders-link"
              >
                {t(idioma, "pedidos")}
              </LocalizedClientLink>
            </div>
          </div>

          <div className="flex items-center h-full">
            <LocalizedClientLink
              href="/"
              className="flex items-center h-full"
              data-testid="nav-store-link"
            >
              <Image
                src="/logo.png"
                alt="SMBB"
                width={200}
                height={65}
                className="h-8 w-auto small:h-10"
              />
            </LocalizedClientLink>
          </div>

          <div className="flex items-center gap-x-2 h-full flex-1 basis-0 justify-end small:gap-x-6">
            <SeletorIdioma atual={idioma} rotulo={t(idioma, "idioma")} />
            <Search />
            <Suspense
              fallback={
                <LocalizedClientLink
                  className="relative flex h-9 items-center gap-2 rounded-lg px-2 text-brand-700"
                  href="/cart"
                  aria-label={`${t(idioma, "carrinho")} (0)`}
                  data-testid="nav-cart-link"
                >
                  <span className="relative flex">
                    <ShoppingCart width={18} height={18} />
                    <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-semibold leading-none text-white">
                      0
                    </span>
                  </span>
                  <span className="hidden small:inline">
                    {t(idioma, "carrinho")}
                  </span>
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
          </div>
        </nav>
      </header>
    </div>
  )
}