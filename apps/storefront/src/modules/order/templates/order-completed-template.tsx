import { CheckCircle2 } from "lucide-react"
import { cookies as nextCookies } from "next/headers"

import CartTotals from "@modules/common/components/cart-totals"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OnboardingCta from "@modules/order/components/onboarding-cta"
import OrderDetails from "@modules/order/components/order-details"
import ShippingDetails from "@modules/order/components/shipping-details"
import PaymentDetails from "@modules/order/components/payment-details"
import { HttpTypes } from "@medusajs/types"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

type OrderCompletedTemplateProps = {
  order: HttpTypes.StoreOrder
}

export default async function OrderCompletedTemplate({
  order,
}: OrderCompletedTemplateProps) {
  const cookies = await nextCookies()
  const idioma = await getIdioma()

  const isOnboarding = cookies.get("_medusa_onboarding")?.value === "true"

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f7f9fc] py-8 sm:py-12">
      <div className="section-container flex w-full max-w-4xl flex-col gap-6">
        {isOnboarding && <OnboardingCta orderId={order.id} />}

        <div className="surface-card p-5 sm:p-8" data-testid="order-complete-container">
          <div className="flex flex-col items-center gap-4 border-b border-grey-10 pb-6 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
              <CheckCircle2 size={30} aria-hidden />
            </span>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {t(idioma, "obrigado")}
              </h1>
              <p className="mt-2 text-sm text-grey-60">
                {t(idioma, "pedido_confirmado")}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-8">
            <OrderDetails order={order} />

            <section>
              <h2 className="mb-1 text-lg font-semibold text-ink">
                {t(idioma, "resumo_pedido")}
              </h2>
              <Items order={order} />
            </section>

            <CartTotals totals={order} />

            <ShippingDetails order={order} />

            <PaymentDetails order={order} />

            <Help />
          </div>
        </div>
      </div>
    </div>
  )
}
