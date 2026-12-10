import { retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import PaymentWrapper from "@modules/checkout/components/payment-wrapper"
import CheckoutForm from "@modules/checkout/templates/checkout-form"
import CheckoutSummary from "@modules/checkout/templates/checkout-summary"
import { Metadata } from "next"
import { notFound } from "next/navigation"

export async function generateMetadata(): Promise<Metadata> {
  const idioma = await getIdioma()

  return {
    title: t(idioma, "finalizar_pedido"),
  }
}

export default async function Checkout() {
  const cart = await retrieveCart()
  const idioma = await getIdioma()

  if (!cart) {
    return notFound()
  }

  const customer = await retrieveCustomer()

  return (
    <div className="content-container py-8 sm:py-12">
      <header className="mb-8 max-w-2xl">
        <p className="section-eyebrow">{t(idioma, "carrinho")}</p>
        <h1 className="page-heading mt-2">{t(idioma, "finalizar_pedido")}</h1>
        <p className="section-description">{t(idioma, "checkout_nota")}</p>
      </header>

      <div className="grid grid-cols-1 items-start gap-8 small:grid-cols-[minmax(0,1fr)_416px] lg:gap-12">
        <PaymentWrapper cart={cart}>
          <CheckoutForm cart={cart} customer={customer} />
        </PaymentWrapper>
        <CheckoutSummary cart={cart} />
      </div>
    </div>
  )
}
