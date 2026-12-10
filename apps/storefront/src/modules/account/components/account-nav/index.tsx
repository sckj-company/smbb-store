"use client"

import { ArrowRightOnRectangle } from "@medusajs/icons"
import { clx } from "@modules/common/components/ui"
import { useParams, usePathname } from "next/navigation"

import { signout } from "@lib/data/customer"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ChevronDown from "@modules/common/icons/chevron-down"
import MapPin from "@modules/common/icons/map-pin"
import Package from "@modules/common/icons/package"
import User from "@modules/common/icons/user"

const AccountNav = ({
  customer,
}: {
  customer: HttpTypes.StoreCustomer | null
}) => {
  const route = usePathname()
  const idioma = useIdioma()
  const { countryCode } = useParams() as { countryCode: string }

  const handleLogout = async () => {
    await signout(countryCode)
  }

  return (
    <div>
      <div className="small:hidden" data-testid="mobile-account-nav">
        {route !== `/${countryCode}/account` ? (
          <LocalizedClientLink
            href="/account"
            className="focus-brand flex min-h-11 items-center gap-x-2 rounded-lg py-2 text-sm font-medium text-grey-60 hover:text-brand-700"
            data-testid="account-main-link"
          >
            <>
              <ChevronDown className="transform rotate-90" />
              <span>{t(idioma, "conta")}</span>
            </>
          </LocalizedClientLink>
        ) : (
          <>
            <div className="mb-4 px-4 text-lg font-semibold text-ink">
              {customer?.first_name}
            </div>
            <div className="text-base-regular">
              <ul>
                <li>
                  <LocalizedClientLink
                    href="/account/profile"
                    className="focus-brand flex min-h-12 items-center justify-between border-b border-grey-20 px-4 py-4 text-grey-70 hover:text-brand-700"
                    data-testid="profile-link"
                  >
                    <>
                      <div className="flex items-center gap-x-2">
                        <User size={20} />
                        <span>{t(idioma, "perfil")}</span>
                      </div>
                      <ChevronDown className="transform -rotate-90" />
                    </>
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink
                    href="/account/addresses"
                    className="focus-brand flex min-h-12 items-center justify-between border-b border-grey-20 px-4 py-4 text-grey-70 hover:text-brand-700"
                    data-testid="addresses-link"
                  >
                    <>
                      <div className="flex items-center gap-x-2">
                        <MapPin size={20} />
                        <span>{t(idioma, "moradas")}</span>
                      </div>
                      <ChevronDown className="transform -rotate-90" />
                    </>
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink
                    href="/account/orders"
                    className="focus-brand flex min-h-12 items-center justify-between border-b border-grey-20 px-4 py-4 text-grey-70 hover:text-brand-700"
                    data-testid="orders-link"
                  >
                    <div className="flex items-center gap-x-2">
                      <Package size={20} />
                      <span>{t(idioma, "pedidos")}</span>
                    </div>
                    <ChevronDown className="transform -rotate-90" />
                  </LocalizedClientLink>
                </li>
                <li>
                  <button
                    type="button"
                    className="focus-brand flex min-h-12 w-full items-center justify-between border-b border-grey-20 px-4 py-4 text-grey-70 hover:text-brand-700"
                    onClick={handleLogout}
                    data-testid="logout-button"
                  >
                    <div className="flex items-center gap-x-2">
                      <ArrowRightOnRectangle />
                      <span>{t(idioma, "terminar_sessao")}</span>
                    </div>
                    <ChevronDown className="transform -rotate-90" />
                  </button>
                </li>
              </ul>
            </div>
          </>
        )}
      </div>
      <div className="hidden small:block" data-testid="account-nav">
        <div>
          <div className="mb-4 border-b border-grey-20 pb-4">
            <h3 className="text-base font-semibold text-ink">
              {t(idioma, "conta")}
            </h3>
          </div>
          <div className="text-base-regular">
            <ul className="mb-0 flex flex-col items-start justify-start gap-y-2">
              <li>
                <AccountNavLink
                  href="/account"
                  route={route!}
                  data-testid="overview-link"
                >
                  {t(idioma, "visao_geral")}
                </AccountNavLink>
              </li>
              <li>
                <AccountNavLink
                  href="/account/profile"
                  route={route!}
                  data-testid="profile-link"
                >
                  {t(idioma, "perfil")}
                </AccountNavLink>
              </li>
              <li>
                <AccountNavLink
                  href="/account/addresses"
                  route={route!}
                  data-testid="addresses-link"
                >
                  {t(idioma, "moradas")}
                </AccountNavLink>
              </li>
              <li>
                <AccountNavLink
                  href="/account/orders"
                  route={route!}
                  data-testid="orders-link"
                >
                  {t(idioma, "pedidos")}
                </AccountNavLink>
              </li>
              <li className="text-grey-700">
                <button
                  type="button"
                  className="focus-brand flex min-h-11 items-center rounded-lg px-3 text-sm text-grey-60 transition-colors hover:bg-red-50 hover:text-red-700"
                  onClick={handleLogout}
                  data-testid="logout-button"
                >
                  {t(idioma, "terminar_sessao")}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

type AccountNavLinkProps = {
  href: string
  route: string
  children: React.ReactNode
  "data-testid"?: string
}

const AccountNavLink = ({
  href,
  route,
  children,
  "data-testid": dataTestId,
}: AccountNavLinkProps) => {
  const { countryCode }: { countryCode: string } = useParams()

  const active = route.split(countryCode)[1] === href
  return (
    <LocalizedClientLink
      href={href}
      className={clx(
        "focus-brand flex min-h-11 w-full items-center rounded-lg px-3 text-sm text-grey-60 transition-colors hover:bg-brand-50 hover:text-brand-700",
        active && "bg-brand-50 font-semibold text-brand-800"
      )}
      aria-current={active ? "page" : undefined}
      data-testid={dataTestId}
    >
      {children}
    </LocalizedClientLink>
  )
}

export default AccountNav
