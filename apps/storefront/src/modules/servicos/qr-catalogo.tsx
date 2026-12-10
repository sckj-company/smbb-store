"use client"

import { QRCodeSVG } from "qrcode.react"
import { Link2, QrCode } from "lucide-react"

import { t, type Idioma } from "@lib/i18n/dicionario"

export default function QrCatalogo({
  url,
  idioma,
}: {
  url: string
  idioma: Idioma
}) {
  return (
    <div className="surface-card flex flex-col items-center gap-5 p-6 text-center sm:p-8">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
        <QrCode size={20} aria-hidden />
      </span>

      <div className="rounded-2xl border border-grey-20 bg-white p-4 shadow-sm">
        <QRCodeSVG value={url} size={210} />
      </div>

      <a
        href={url}
        className="inline-flex max-w-full items-center gap-2 break-all text-center text-sm font-medium text-brand-700 underline-offset-4 hover:underline focus-brand"
      >
        <Link2 size={15} className="shrink-0" aria-hidden />
        <span className="break-all">{url}</span>
      </a>

      <p className="max-w-xs text-sm leading-6 text-grey-60">
        {t(idioma, "qr_ajuda")}
      </p>
    </div>
  )
}
