"use server"

import { cookies } from "next/headers"
import { updateLocale } from "@lib/data/locale-actions"
import { IDIOMAS_VALIDOS, LOCALE_MEDUSA, type Idioma } from "./dicionario"

export async function definirIdioma(idioma: string) {
  if (!IDIOMAS_VALIDOS.includes(idioma)) return

  const c = await cookies()
  c.set("idioma", idioma, { path: "/", maxAge: 60 * 60 * 24 * 365 })

  // Guarda o idioma do Medusa, actualiza o carrinho e limpa a cache de produtos
  try {
    await updateLocale(LOCALE_MEDUSA[idioma as Idioma])
  } catch {
    // se o carrinho não aceitar o idioma, o resto continua a funcionar
  }
}