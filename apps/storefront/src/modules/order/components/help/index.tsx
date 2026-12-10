"use client"

import { ArrowRight, LifeBuoy, RotateCcw } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

const Help = () => {
  const idioma = useIdioma()

  return (
    <div className="rounded-xl border border-grey-20 p-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-ink">
        <LifeBuoy size={16} className="text-brand-600" aria-hidden />
        {t(idioma, "precisa_ajuda")}
      </p>

      <div className="mt-3 flex flex-col gap-2 text-sm">
        <LocalizedClientLink
          href="/contact"
          className="inline-flex items-center gap-2 font-medium text-brand-700 transition-colors hover:text-brand-800 focus-brand"
        >
          {t(idioma, "contacto")}
          <ArrowRight size={14} aria-hidden />
        </LocalizedClientLink>
        <LocalizedClientLink
          href="/returns"
          className="inline-flex items-center gap-2 font-medium text-brand-700 transition-colors hover:text-brand-800 focus-brand"
        >
          <RotateCcw size={14} aria-hidden />
          {t(idioma, "devolucoes_trocas")}
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default Help
