"use client"

import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ArrowRight } from "lucide-react"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

type SummaryProps = {
  cart: HttpTypes.StoreCart
}

const Summary = ({ cart }: SummaryProps) => {
  const idioma = useIdioma()

  const moeda = (valor: number) =>
    new Intl.NumberFormat("pt-AO", {
      style: "currency",
      currency: cart.currency_code.toUpperCase(),
    }).format(valor)

  const quantidade =
    cart.items?.reduce((total, item) => total + item.quantity, 0) ?? 0

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-ink">
          {t(idioma, "resumo")}
        </h2>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
          {quantidade} {t(idioma, "artigos")}
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between text-sm text-grey-60">
          <span>{t(idioma, "subtotal")}</span>
          <span>{moeda(cart.subtotal)}</span>
        </div>
        <p className="text-xs text-grey-40">{t(idioma, "sem_impostos")}</p>
      </div>

      <div className="flex items-center justify-between border-t border-grey-20 pt-4">
        <span className="text-base font-semibold text-ink">
          {t(idioma, "total")}
        </span>
        <span
          className="text-xl font-semibold text-brand-700"
          data-testid="cart-total"
        >
          {moeda(cart.total)}
        </span>
      </div>

      <LocalizedClientLink
        href="/solicitacao"
        data-testid="checkout-button"
        className="btn-primary h-12 w-full text-base"
      >
        {t(idioma, "enviar_solicitacao")}
        <ArrowRight size={16} />
      </LocalizedClientLink>

      <p className="text-xs leading-5 text-grey-40">
        {t(idioma, "pedido_orcamento_nota")}
      </p>
    </div>
  )
}

export default Summary
