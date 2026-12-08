import { cookies } from "next/headers"
import { IDIOMAS_VALIDOS, type Idioma } from "./dicionario"

export async function getIdioma(): Promise<Idioma> {
  const valor = (await cookies()).get("idioma")?.value ?? ""
  return IDIOMAS_VALIDOS.includes(valor) ? (valor as Idioma) : "pt"
}