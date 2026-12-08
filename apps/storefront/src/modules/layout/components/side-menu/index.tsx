"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import { XMark } from "@medusajs/icons"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Text, clx } from "@modules/common/components/ui"
import { useParams, usePathname } from "next/navigation"
import { Fragment } from "react"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

const ITENS = [
  { chave: "inicio", href: "/" },
  { chave: "servicos", href: "/servicos" },
  { chave: "catalogo", href: "/catalogo" },
  { chave: "pedidos", href: "/pedidos" },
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
                <div
                  className="fixed inset-0 z-[50] bg-ink/40 pointer-events-auto"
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
                <PopoverPanel className="flex flex-col absolute w-full pr-4 sm:pr-0 sm:w-1/3 2xl:w-1/4 sm:min-w-min h-[calc(100vh-1rem)] z-[51] inset-x-0 text-sm text-white m-2 backdrop-blur-2xl">
                  <div
                    data-testid="nav-menu-popup"
                    className="flex flex-col h-full bg-brand-900/85 backdrop-blur-xl rounded-rounded justify-between p-6"
                  >
                    <div className="flex justify-end" id="xmark">
                      <button
                        data-testid="close-menu-button"
                        onClick={close}
                        aria-label={t(idioma, "fechar_menu")}
                      >
                        <XMark />
                      </button>
                    </div>
                    <ul className="flex flex-col gap-6 items-start justify-start">
                      {ITENS.map((item) => {
                        const ativo = pathname === `/${countryCode}${item.href}`
                        return (
                          <li key={item.href}>
                            <LocalizedClientLink
                              href={item.href}
                              className={clx(
                                "text-3xl leading-10 transition-colors",
                                ativo
                                  ? "text-brand-300"
                                  : "text-white hover:text-brand-300"
                              )}
                              onClick={close}
                              data-testid={`${item.chave}-link`}
                            >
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