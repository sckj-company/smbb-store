import Image from "next/image"
import { Clock, MapPin, Phone } from "lucide-react"

import type { Idioma } from "@lib/i18n/dicionario"
import { t } from "@lib/i18n/dicionario"

const IMAGEM_HERO =
  "https://ik.imagekit.io/5jv1qkibx/smbb-store/varios%20extintores.jpg"

export default function HeroSmbb({
  idioma,
  largura = "max-w-2xl",
  children,
}: {
  idioma: Idioma
  largura?: string
  children?: React.ReactNode
}) {
  return (
    <>
      <div className="relative h-[250px] w-full bg-grey-10 small:h-[350px]">
        <Image
          src={IMAGEM_HERO}
          alt={t(idioma, "catalogo")}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/20 to-transparent" />
      </div>

      <div className={`relative z-10 mx-auto w-full ${largura} px-4`}>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-xl border border-brand-100 bg-white p-5 shadow-lg xsmall:flex-row xsmall:items-start">
          <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-lg bg-white p-2 ring-1 ring-brand-100">
            <Image
              src="/logo.png"
              alt="SMBB"
              width={200}
              height={65}
              className="h-auto w-full"
            />
          </div>

          <div className="mt-2 flex-1 text-center xsmall:mt-0 xsmall:text-left">
            <h1 className="text-xl font-bold text-ink">
              {t(idioma, "smbb_descricao")}
            </h1>
            <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-grey-60 xsmall:justify-start">
              <span className="flex items-center gap-1">
                <Clock size={16} className="text-brand-600" />
                {t(idioma, "aberto")}
              </span>
              <span className="flex items-center gap-1">
                <Phone size={16} className="text-brand-600" />
                {t(idioma, "telefone_smbb")}
              </span>
              <span className="flex items-start gap-1 whitespace-pre-line">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-600" />
                {t(idioma, "endereco_smbb")}
              </span>
            </div>
            <p className="mt-2 text-xs text-grey-40">
              {t(idioma, "compromisso_smbb")}
            </p>
          </div>
        </div>

        {children}
      </div>
    </>
  )
}
