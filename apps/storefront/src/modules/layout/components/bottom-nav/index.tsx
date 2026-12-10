"use client"

import { ClipboardList, Home, LayoutGrid } from "lucide-react"
import { usePathname } from "next/navigation"

import { t } from "@lib/i18n/dicionario"
import { useIdioma } from "@lib/i18n/use-idioma"
import SeletorIdioma from "@modules/idioma/seletor-idioma"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const links = [
  { chave: "inicio", href: "/", icon: Home },
  { chave: "catalogo", href: "/catalogo", icon: LayoutGrid },
  { chave: "pedidos", href: "/pedidos", icon: ClipboardList },
] as const

export default function BottomNav() {
  const pathname = usePathname()
  const idioma = useIdioma()
  const caminho = pathname.split("/").slice(2).join("/")

  function estaAtivo(href: string) {
    if (href === "/") return caminho === ""
    const alvos =
      href === "/catalogo" ? ["catalogo", "catalogo-info"] : [href.slice(1)]
    return alvos.some(
      (alvo) => caminho === alvo || caminho.startsWith(`${alvo}/`)
    )
  }

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-100 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_10px_rgba(0,0,0,0.05)] small:hidden">
      <div className="mx-auto flex h-16 max-w-md items-center justify-around">
        {links.map((link) => {
          const ativo = estaAtivo(link.href)
          const Icon = link.icon

          return (
            <LocalizedClientLink
              key={link.href}
              href={link.href}
              aria-current={ativo ? "page" : undefined}
              className={`flex h-full w-full flex-col items-center justify-center gap-1 ${
                ativo
                  ? "text-brand-600"
                  : "text-grey-40 hover:text-grey-60"
              }`}
            >
              <Icon size={22} strokeWidth={ativo ? 2.5 : 2} />
              <span className="text-[10px] font-medium">
                {t(idioma, link.chave)}
              </span>
            </LocalizedClientLink>
          )
        })}
        <SeletorIdioma
          atual={idioma}
          rotulo={t(idioma, "idioma")}
          variante="nav"
          posicao="cima"
        />
      </div>
    </nav>
  )
}
