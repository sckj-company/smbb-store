"use client"

import { QRCodeSVG } from "qrcode.react"
import { t, type Idioma } from "@lib/i18n/dicionario"

export default function QrCatalogo({
  url,
  idioma,
}: {
  url: string
  idioma: Idioma
}) {
  return (
    <div className="brand-card flex flex-col items-center gap-4">
      <div className="rounded border border-brand-100 bg-white p-4">
        <QRCodeSVG value={url} size={220} />
      </div>
      <a
        href={url}
        className="break-all text-center text-brand-700 underline hover:text-brand-800"
      >
        {url}
      </a>
      <p className="text-center text-grey-60">{t(idioma, "qr_ajuda")}</p>
    </div>
  )
}