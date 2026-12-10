import Image from "next/image"
import { Suspense } from "react"
import { ClipboardList, Store, Wrench } from "lucide-react"

import { ShoppingCart } from "@medusajs/icons"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import SeletorIdioma from "@modules/idioma/seletor-idioma"
import CartButton from "@modules/layout/components/cart-button"
import Search from "@modules/layout/components/search"
import SideMenu from "@modules/layout/components/side-menu"

const DESKTOP_LINKS = [
  { chave: "inicio", href: "/" },
  { chave: "loja", href: "/catalogo", icon: Store },
  { chave: "manutencao", href: "/servicos/manutencao", icon: Wrench },
  { chave: "pedidos", href: "/pedidos", icon: ClipboardList },
] as const

export default async function Nav({ className }: { className?: string }) {
  const idioma = await getIdioma()

  return (
    <div className={`sticky inset-x-0 top-0 z-50 ${className ?? ""}`}>
      <header className="relative border-b border-grey-10 bg-white/90 backdrop-blur-xl">
        <nav className="content-container grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-3 small:h-[72px] small:gap-6">
          <div className="flex h-full items-center gap-6">
            <div className="flex h-full items-center small:hidden">
              <SideMenu />
            </div>
            <div className="hidden items-center gap-7 small:flex">
              {DESKTOP_LINKS.map((link) => (
                <LocalizedClientLink
                  key={link.href}
                  href={link.href}
                  className="relative inline-flex items-center gap-1.5 text-sm font-medium text-grey-60 transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-brand-600 after:transition-all after:duration-200 hover:text-ink hover:after:w-full"
                  data-testid={`nav-${link.chave}-link`}
                >
                  {"icon" in link && <link.icon size={16} aria-hidden />}
                  {t(idioma, link.chave)}
                </LocalizedClientLink>
              ))}
            </div>
          </div>

          <LocalizedClientLink
            href="/"
            className="flex items-center justify-center"
            aria-label="SMBB"
            data-testid="nav-store-link"
          >
            <Image
              src="/logo.png"
              alt="SMBB"
              width={200}
              height={65}
              priority
              className="h-8 w-auto small:h-9"
            />
          </LocalizedClientLink>

          <div className="flex items-center justify-end gap-3 text-grey-60 small:gap-5">
            <SeletorIdioma atual={idioma} rotulo={t(idioma, "idioma")} />
            <Search />
            <Suspense
              fallback={
                <LocalizedClientLink
                  className="relative flex h-9 items-center gap-2 rounded-lg px-1.5 text-grey-60 transition-colors hover:text-brand-700"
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
