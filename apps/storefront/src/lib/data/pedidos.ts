"use server"

const BACKEND = process.env.MEDUSA_BACKEND_URL || "http://localhost:9000"
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || ""

export async function pesquisarPedidos(
  telefone: string
): Promise<{ ok: true; dados: unknown } | { ok: false; erro: string }> {
  try {
    const res = await fetch(
      `${BACKEND}/store/orders-by-phone?telefone=${encodeURIComponent(telefone)}`,
      {
        headers: { "x-publishable-api-key": PUBLISHABLE_KEY },
        cache: "no-store",
      }
    )
    const data = await res.json().catch(() => null)
    if (!res.ok) {
      return {
        ok: false,
        erro: data?.message || "Não foi possível pesquisar os pedidos.",
      }
    }
    return { ok: true, dados: data }
  } catch {
    return { ok: false, erro: "Sem ligação ao servidor. Tente novamente." }
  }
}