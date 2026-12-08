"use server"

const BACKEND = process.env.MEDUSA_BACKEND_URL || "http://localhost:9000"
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || ""

export async function enviarPedidoServico(input: {
  tipo: "recarga" | "preventiva_corretiva"
  quilos: string
  estado_extintor?: string
  componentes?: string
  nome_cliente: string
  telefone: string
}): Promise<{ ok: true; id: string } | { ok: false; erro: string }> {
  try {
    const res = await fetch(`${BACKEND}/store/service-requests`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-publishable-api-key": PUBLISHABLE_KEY,
      },
      body: JSON.stringify(input),
      cache: "no-store",
    })
    const data = await res.json().catch(() => null)

    if (!res.ok) {
      return {
        ok: false,
        erro: data?.message || "Não foi possível enviar o pedido.",
      }
    }
    return { ok: true, id: String(data.service_request.id) }
  } catch {
    return { ok: false, erro: "Sem ligação ao servidor. Tente novamente." }
  }
}