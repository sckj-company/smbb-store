import Image from "next/image"
import { ShieldCheck } from "lucide-react"

import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ChevronDown from "@modules/common/icons/chevron-down"

export default async function CheckoutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const idioma = await getIdioma()

  return (
    <div className="relative min-h-screen w-full bg-[#f7f9fc]">
      <header className="sticky top-0 z-40 border-b border-grey-20 bg-white/95 backdrop-blur">
        <nav className="content-container flex h-16 items-center justify-between gap-4">
          <LocalizedClientLink
            href="/cart"
            className="focus-brand flex min-h-11 flex-1 basis-0 items-center gap-x-2 rounded-lg text-sm font-medium text-grey-60 transition-colors hover:text-brand-700"
            data-testid="back-to-cart-link"
          >
            <ChevronDown className="rotate-90" size={16} />
            <span className="hidden xsmall:inline">
              {t(idioma, "voltar_carrinho")}
            </span>
            <span className="xsmall:hidden">{t(idioma, "carrinho")}</span>
          </LocalizedClientLink>

          <LocalizedClientLink
            href="/"
            className="focus-brand flex items-center justify-center rounded-lg px-2"
            data-testid="store-link"
          >
            <Image
              src="/logo.png"
              alt="SMBB"
              width={200}
              height={65}
              priority
              className="h-8 w-auto"
            />
          </LocalizedClientLink>

          <div className="flex flex-1 basis-0 items-center justify-end">
            <span className="hidden items-center gap-2 rounded-full border border-grey-20 px-3 py-1.5 text-xs font-medium text-grey-60 xsmall:inline-flex">
              <ShieldCheck size={15} className="text-brand-600" aria-hidden />
              {t(idioma, "pagamento_seguro")}
            </span>
          </div>
        </nav>
      </header>

      <div className="relative" data-testid="checkout-container">
        {children}
      </div>
    </div>
  )
}
