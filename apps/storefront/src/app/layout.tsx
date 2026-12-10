import { getBaseURL } from "@lib/util/env"
import { getIdioma } from "@lib/i18n/idioma"
import { Metadata } from "next"
import "styles/globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

export default async function RootLayout(props: {
  children: React.ReactNode
}) {
  const idioma = await getIdioma()
  const htmlLanguage =
    idioma === "zh" ? "zh-Hans" : idioma === "en" ? "en" : "pt-AO"

  return (
    <html lang={htmlLanguage} data-mode="light">
      <head>
        <link rel="ucp" href="/.well-known/ucp" />
      </head>
      <body>
        <main className="relative">{props.children}</main>
      </body>
    </html>
  )
}
