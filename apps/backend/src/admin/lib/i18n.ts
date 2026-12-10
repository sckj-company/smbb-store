import { useState } from "react"

export type Idioma = "pt" | "en" | "zh" | "pt-zh"

export type Texto = { pt: string; en: string; zh: string }

export const CHAVE_IDIOMA = "smbb_idioma_admin"

export const OPCOES_IDIOMA: { codigo: Idioma; rotulo: string }[] = [
  { codigo: "pt", rotulo: "Português" },
  { codigo: "en", rotulo: "English" },
  { codigo: "zh", rotulo: "中文" },
  { codigo: "pt-zh", rotulo: "Português + 中文" },
]

export const juntarTexto = (idioma: Idioma, texto: Texto) =>
  idioma === "pt-zh" ? `${texto.pt} / ${texto.zh}` : texto[idioma]

export const lerIdioma = (): Idioma => {
  try {
    const valor = localStorage.getItem(CHAVE_IDIOMA)
    if (valor === "pt" || valor === "en" || valor === "zh" || valor === "pt-zh") {
      return valor
    }
  } catch {
    // sem acesso ao armazenamento do navegador
  }
  return "pt"
}

export const localeDoIdioma = (idioma: Idioma) =>
  idioma === "en" ? "en-GB" : idioma === "zh" ? "zh-CN" : "pt-PT"

export const formatarDataHora = (iso: string, idioma: Idioma) => {
  const data = new Date(iso)
  if (Number.isNaN(data.getTime())) return iso
  return data.toLocaleString(localeDoIdioma(idioma), {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export const formatarMoeda = (valor: number, moeda: string, idioma: Idioma) => {
  try {
    return new Intl.NumberFormat(localeDoIdioma(idioma), {
      style: "currency",
      currency: moeda.toUpperCase(),
    }).format(valor)
  } catch {
    return `${valor.toFixed(2)} ${moeda.toUpperCase()}`
  }
}

export function useIdiomaAdmin() {
  const [idioma, setIdioma] = useState<Idioma>(lerIdioma)

  const mudarIdioma = (novo: Idioma) => {
    setIdioma(novo)
    try {
      localStorage.setItem(CHAVE_IDIOMA, novo)
    } catch {
      // ignora
    }
  }

  return { idioma, mudarIdioma }
}
