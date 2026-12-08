"use server"

import { listProducts } from "./products"

const normalizar = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()

export async function pesquisarProdutos(termo: string, countryCode: string) {
  const palavras = normalizar(termo.trim().slice(0, 100))
    .split(/\s+/)
    .filter(Boolean)
  if (!palavras.length) return []

  // Lê o catálogo (até 5 páginas de 100 produtos) no idioma actual
  const todos = []
  let pagina: number | null = 1
  while (pagina && pagina <= 5) {
    const r = await listProducts({
      pageParam: pagina,
      countryCode,
      queryParams: {
        limit: 100,
        fields: "id,title,handle,thumbnail,description",
      },
    })
    todos.push(...r.response.products)
    pagina = r.nextPage
  }

  return todos
    .filter((p) => {
      const texto = normalizar(
        `${p.title ?? ""} ${p.description ?? ""} ${(p.handle ?? "").replace(
          /-/g,
          " "
        )}`
      )
      return palavras.every((palavra) => texto.includes(palavra))
    })
    .slice(0, 12)
    .map((p) => ({
      id: p.id,
      title: p.title ?? "",
      handle: p.handle ?? "",
      thumbnail: p.thumbnail ?? null,
    }))
}