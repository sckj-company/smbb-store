"use client"

import { Heading } from "@medusajs/ui"
import { HttpTypes } from "@medusajs/types"
import { Button } from "@modules/common/components/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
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

  return (
    <div className="flex flex-col gap-y-4">
      <Heading level="h2" className="text-[2rem] leading-[2.75rem]">
        {t(idioma, "resumo")}
      </Heading>
      <div className="flex justify-between border-t pt-4 font-semibold">
        <span>{t(idioma, "total")}</span>
        <span data-testid="cart-total">{moeda(cart.total)}</span>
      </div>
      <LocalizedClientLink href="/solicitacao" data-testid="checkout-button">
        <Button className="w-full h-11 font-semibold shadow-sm">
          {t(idioma, "enviar_solicitacao")}
        </Button>
      </LocalizedClientLink>
    </div>
  )
}

export default Summary