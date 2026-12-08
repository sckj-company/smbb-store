"use client"

import { useSyncExternalStore } from "react"
import { IDIOMAS_VALIDOS, type Idioma } from "./dicionario"

function ler(): Idioma {
  const m = document.cookie.match(/(?:^|; )idioma=([^;]*)/)
  const v = m ? decodeURIComponent(m[1]) : ""
  return IDIOMAS_VALIDOS.includes(v) ? (v as Idioma) : "pt"
}

function subscrever(cb: () => void) {
  window.addEventListener("idioma-mudou", cb)
  return () => window.removeEventListener("idioma-mudou", cb)
}

export function useIdioma(): Idioma {
  return useSyncExternalStore(subscrever, ler, () => "pt")
}