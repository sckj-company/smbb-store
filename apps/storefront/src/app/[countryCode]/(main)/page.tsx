import Image from "next/image"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

export const metadata = {
  title: "SMBB",
}

export default async function Home() {
  const idioma = await getIdioma()

  return (
    <div>
      <section className="relative overflow-hidden border-b border-brand-100 bg-gradient-to-b from-brand-50 via-white to-white px-6 py-16 text-center small:py-28">
        <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-40 max-w-3xl rounded-full bg-brand-100/40 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <Image
            src="/logo.png"
            alt="SMBB"
            width={200}
            height={65}
            className="mx-auto mb-6 h-14 w-auto drop-shadow-sm small:mb-10 small:h-20"
          />
          <h1 className="mb-5 text-3xl font-semibold tracking-tight text-ink small:text-5xl">
            {t(idioma, "home_titulo")}
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-base leading-7 text-grey-60">
            {t(idioma, "home_texto")}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <LocalizedClientLink
              href="/servicos"
              className="btn-primary shadow-sm shadow-brand-600/20"
            >
              {t(idioma, "home_servicos")}
            </LocalizedClientLink>
            <LocalizedClientLink href="/pedidos" className="btn-secondary">
              {t(idioma, "home_pedidos")}
            </LocalizedClientLink>
          </div>
        </div>
      </section>
    </div>
  )
}