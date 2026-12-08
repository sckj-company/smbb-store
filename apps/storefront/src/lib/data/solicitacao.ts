"use server"

import { cookies } from "next/headers"

const BACKEND = process.env.MEDUSA_BACKEND_URL || "http://localhost:9000"
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || ""
const COOKIE_CARRINHO = "_medusa_cart_id"

async function medusa<T>(
  path: string,
  init?: { method?: string; body?: unknown }
): Promise<T> {
  const res = await fetch(`${BACKEND}${path}`, {
    method: init?.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      "x-publishable-api-key": PUBLISHABLE_KEY,
    },
    body: init?.body ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
  })
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    throw new Error(data?.message || `Erro ${res.status} em ${path}`)
  }
  return data as T
}

export async function enviarSolicitacao(input: {
  nome: string
  telefone: string
}): Promise<{ ok: true; numero: number; id: string } | { ok: false; erro: string }> {
  const cookieStore = await cookies()
  const cartId = cookieStore.get(COOKIE_CARRINHO)?.value
  if (!cartId) return { ok: false, erro: "O carrinho está vazio." }

  const nome = input.nome.trim()
  const telefone = input.telefone.trim()
  const digitos = telefone.replace(/\D/g, "")
  if (nome.length < 2 || digitos.length < 9) {
    return { ok: false, erro: "Preencha o nome e um telefone válido." }
  }

  const [primeiro, ...resto] = nome.split(/\s+/)
  const endereco = {
    first_name: primeiro,
    last_name: resto.join(" ") || "-",
    address_1: "Pedido online (sem morada)",
    city: "-",
    country_code: "ao",
    phone: telefone,
  }

  try {
    // 1) Dados do cliente (o Medusa exige e-mail: geramos um a partir do telefone)
    await medusa(`/store/carts/${cartId}`, {
      method: "POST",
      body: {
        email: `${digitos}@smbb.local`,
        shipping_address: endereco,
        billing_address: endereco,
        metadata: { telefone },
      },
    })

    // 2) Opção de envio (a gratuita criada no admin)
    const { shipping_options } = await medusa<{
      shipping_options: { id: string }[]
    }>(`/store/shipping-options?cart_id=${cartId}`)
    if (!shipping_options?.length) {
      return {
        ok: false,
        erro: "Falta configurar uma opção de envio no painel administrativo.",
      }
    }
    await medusa(`/store/carts/${cartId}/shipping-methods`, {
      method: "POST",
      body: { option_id: shipping_options[0].id },
    })

    // 3) Pagamento manual (sem cobrança online)
    const { cart } = await medusa<{
      cart: { payment_collection?: { id: string } | null }
    }>(`/store/carts/${cartId}?fields=*payment_collection`)
    let collectionId = cart.payment_collection?.id
    if (!collectionId) {
      const { payment_collection } = await medusa<{
        payment_collection: { id: string }
      }>(`/store/payment-collections`, {
        method: "POST",
        body: { cart_id: cartId },
      })
      collectionId = payment_collection.id
    }
    await medusa(`/store/payment-collections/${collectionId}/payment-sessions`, {
      method: "POST",
      body: { provider_id: "pp_system_default" },
    })

    // 4) Fechar o pedido
    const result = await medusa<{
      type: string
      order?: { id: string; display_id: number }
      error?: { message: string }
    }>(`/store/carts/${cartId}/complete`, { method: "POST" })

    if (result.type !== "order" || !result.order) {
      return {
        ok: false,
        erro: result.error?.message || "Não foi possível concluir o pedido.",
      }
    }

    cookieStore.delete(COOKIE_CARRINHO)
        return { ok: true, numero: result.order.display_id, id: result.order.id }
  } catch (e) {
    return { ok: false, erro: (e as Error).message }
  }
}