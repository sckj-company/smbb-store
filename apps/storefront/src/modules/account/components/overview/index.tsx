import { ArrowRight, Package } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import { HttpTypes } from "@medusajs/types"

type OverviewProps = {
  customer: HttpTypes.StoreCustomer | null
  orders: HttpTypes.StoreOrder[] | null
}

const Overview = async ({ customer, orders }: OverviewProps) => {
  const idioma = await getIdioma()
  const locale =
    idioma === "en" ? "en-GB" : idioma === "zh" ? "zh-CN" : "pt-PT"

  return (
    <div data-testid="overview-page-wrapper">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span
            className="text-xl font-semibold text-ink sm:text-2xl"
            data-testid="welcome-message"
            data-value={customer?.first_name}
          >
            {t(idioma, "conta_ola")} {customer?.first_name}
          </span>
          <p className="mt-1 text-sm text-grey-60">
            {t(idioma, "conta_entrou_como")}:{" "}
            <span
              className="font-medium text-ink"
              data-testid="customer-email"
              data-value={customer?.email}
            >
              {customer?.email}
            </span>
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 xsmall:grid-cols-2">
        <div className="surface-muted p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-grey-50">
            {t(idioma, "conta_perfil")}
          </p>
          <div className="mt-2 flex items-end gap-2">
            <span
              className="text-3xl font-semibold leading-none text-brand-700"
              data-testid="customer-profile-completion"
              data-value={getProfileCompletion(customer)}
            >
              {getProfileCompletion(customer)}%
            </span>
            <span className="text-xs font-medium uppercase text-grey-50">
              {t(idioma, "conta_perfil_concluido")}
            </span>
          </div>
        </div>

        <div className="surface-muted p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-grey-50">
            {t(idioma, "moradas")}
          </p>
          <div className="mt-2 flex items-end gap-2">
            <span
              className="text-3xl font-semibold leading-none text-brand-700"
              data-testid="addresses-count"
              data-value={customer?.addresses?.length || 0}
            >
              {customer?.addresses?.length || 0}
            </span>
            <span className="text-xs font-medium uppercase text-grey-50">
              {t(idioma, "conta_moradas_guardadas")}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-base font-semibold text-ink">
          {t(idioma, "conta_pedidos_recentes")}
        </h3>

        <ul className="mt-4 flex flex-col gap-3" data-testid="orders-wrapper">
          {orders && orders.length > 0 ? (
            orders.slice(0, 5).map((order) => (
              <li
                key={order.id}
                data-testid="order-wrapper"
                data-value={order.id}
              >
                <LocalizedClientLink
                  href={`/account/orders/details/${order.id}`}
                  className="group flex flex-wrap items-center justify-between gap-4 rounded-xl border border-grey-20 bg-white p-4 transition-colors hover:border-brand-200 hover:bg-brand-50/40 focus-brand"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                      <Package size={18} aria-hidden />
                    </span>
                    <div>
                      <p
                        className="text-sm font-semibold text-ink"
                        data-testid="order-id"
                        data-value={order.display_id}
                      >
                        #{order.display_id}
                      </p>
                      <p
                        className="text-xs text-grey-50"
                        data-testid="order-created-date"
                      >
                        {new Date(order.created_at).toLocaleDateString(locale)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span
                      className="text-sm font-semibold text-brand-700"
                      data-testid="order-amount"
                    >
                      {convertToLocale({
                        amount: order.total,
                        currency_code: order.currency_code,
                      })}
                    </span>
                    <ArrowRight
                      size={16}
                      className="text-grey-40 transition-transform group-hover:translate-x-1 group-hover:text-brand-700"
                      aria-hidden
                    />
                  </div>
                </LocalizedClientLink>
              </li>
            ))
          ) : (
            <li
              className="surface-muted px-4 py-6 text-sm text-grey-60"
              data-testid="no-orders-message"
            >
              {t(idioma, "conta_sem_pedidos")}
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}

const getProfileCompletion = (customer: HttpTypes.StoreCustomer | null) => {
  let count = 0

  if (!customer) {
    return 0
  }

  if (customer.email) {
    count++
  }

  if (customer.first_name && customer.last_name) {
    count++
  }

  if (customer.phone) {
    count++
  }

  const billingAddress = customer.addresses?.find(
    (addr) => addr.is_default_billing
  )

  if (billingAddress) {
    count++
  }

  return (count / 4) * 100
}

export default Overview
