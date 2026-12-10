import { ShoppingCart } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

const EmptyCartMessage = async () => {
  const idioma = await getIdioma()

  return (
    <div
      className="surface-muted flex flex-col items-center gap-4 px-6 py-20 text-center"
      data-testid="empty-cart-message"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm">
        <ShoppingCart size={28} aria-hidden />
      </span>
      <h2 className="text-xl font-semibold text-ink sm:text-2xl">
        {t(idioma, "carrinho_vazio")}
      </h2>
      <p className="max-w-md text-sm leading-6 text-grey-60">
        {t(idioma, "carrinho_vazio_texto")}
      </p>
      <LocalizedClientLink href="/catalogo" className="btn-primary mt-2">
        {t(idioma, "ver_catalogo")}
      </LocalizedClientLink>
    </div>
  )
}

export default EmptyCartMessage
