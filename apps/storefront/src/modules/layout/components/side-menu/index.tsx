"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import { XMark } from "@medusajs/icons"
import { ClipboardList, Store, Wrench } from "lucide-react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Text, clx } from "@modules/common/components/ui"
import { useParams, usePathname } from "next/navigation"
import { Fragment } from "react"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

const ITENS = [
  { chave: "inicio", href: "/" },
  { chave: "loja", href: "/catalogo", icon: Store },
  { chave: "manutencao", href: "/servicos/manutencao", icon: Wrench },
  { chave: "pedidos", href: "/pedidos", icon: ClipboardList },
  { chave: "carrinho", href: "/cart" },
] as const

const SideMenu = () => {
  const idioma = useIdioma()
  const { countryCode } = useParams()
  const pathname = usePathname()

  return (
    <div className="h-full">
      <div className="flex items-center h-full">
        <Popover className="h-full flex">
          {({ open, close }) => (
            <>
              <div className="relative flex h-full">
                <Popover.Button
                  data-testid="nav-menu-button"
                  className="relative h-full flex items-center transition-all ease-out duration-200 focus:outline-none hover:text-brand-700"
                >
                  {t(idioma, "menu")}
                </Popover.Button>
              </div>

              {open && (
                <button
                  type="button"
                  aria-label={t(idioma, "fechar_menu")}
                  className="fixed inset-0 z-[50] cursor-default bg-ink/45 backdrop-blur-[2px]"
                  onClick={close}
                  data-testid="side-menu-backdrop"
                />
              )}

              <Transition
                show={open}
                as={Fragment}
                enter="transition ease-out duration-150"
                enterFrom="opacity-0"
                enterTo="opacity-100 backdrop-blur-2xl"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 backdrop-blur-2xl"
                leaveTo="opacity-0"
              >
                <PopoverPanel className="fixed inset-y-3 left-3 z-[51] flex w-[min(88vw,360px)] flex-col text-sm text-white">
                  <div
                    data-testid="nav-menu-popup"
                    className="flex h-full flex-col justify-between rounded-2xl bg-brand-900 p-6 shadow-2xl"
                  >
                    <div className="flex justify-end">
                      <button
                        data-testid="close-menu-button"
                        onClick={close}
                        aria-label={t(idioma, "fechar_menu")}
                        className="focus-brand flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
                      >
                        <XMark />
                      </button>
                    </div>
                    <ul className="flex flex-col items-start justify-start gap-3">
                      {ITENS.map((item) => {
                        const rota = `/${countryCode}${item.href}`
                        const ativo =
                          pathname === rota || pathname.startsWith(`${rota}/`)
                        const Icone = "icon" in item ? item.icon : undefined
                        return (
                          <li key={item.href}>
                            <LocalizedClientLink
                              href={item.href}
                              className={clx(
                                "flex min-h-12 items-center gap-3 text-2xl font-medium leading-10 transition-colors",
                                ativo
                                  ? "text-brand-300"
                                  : "text-white hover:text-brand-300"
                              )}
                              onClick={close}
                              data-testid={`${item.chave}-link`}
                            >
                              {Icone && <Icone size={22} aria-hidden />}
                              {t(idioma, item.chave)}
                            </LocalizedClientLink>
                          </li>
                        )
                      })}
                    </ul>
                    <div className="flex flex-col gap-y-6">
                      <Text className="flex justify-between txt-compact-small">
                        © {new Date().getFullYear()} SMBB.{" "}
                        {t(idioma, "direitos")}
                      </Text>
                    </div>
                  </div>
                </PopoverPanel>
              </Transition>
            </>
          )}
        </Popover>
      </div>
    </div>
  )
}

export default SideMenu