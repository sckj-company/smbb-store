import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import { getIdioma } from "./idioma"

// No modo "Português + 中文", devolve os títulos já juntos, por id de produto.
// Nos outros modos devolve vazio (o carrinho já vem traduzido).
export async function tituloPorProduto(
  cart: HttpTypes.StoreCart
): Promise<Record<string, string>> {
  const idioma = await getIdioma()
  if (idioma !== "pt-zh" || !cart.items?.length) return {}

  const ids = Array.from(
    new Set(
      cart.items
        .map((i) => i.product_id)
        .filter((id): id is string => Boolean(id))
    )
  )
  if (!ids.length) return {}

  try {
    const { response } = await listProducts({
      regionId: cart.region_id,
      queryParams: { id: ids, limit: 100 },
    })
    return Object.fromEntries(
      response.products.map((p) => [p.id, p.title] as [string, string])
    )
  } catch {
    return {}
  }
}