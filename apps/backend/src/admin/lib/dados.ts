import type { Texto } from "./i18n"

export type PedidoServico = {
  id: string
  tipo: "recarga" | "preventiva_corretiva"
  quilos: number
  tipo_extintor: string
  estado_extintor: string | null
  componentes: string | null
  nome_cliente: string
  telefone: string
  estado: string
  created_at: string
}

export type Encomenda = {
  id: string
  display_id: number
  status: string
  payment_status: string
  fulfillment_status: string
  total: number
  currency_code: string
  created_at: string
  email: string | null
}

export type ArtigoStock = {
  id: string
  sku: string | null
  title: string | null
  stocked_quantity: number
  reserved_quantity: number
}

export type ArtigoStockBaixo = ArtigoStock & { disponivel: number }

export type CorEstado = "green" | "red" | "blue" | "orange" | "purple" | "grey"

export const LIMITE_STOCK_BAIXO = 5

export const ESTADOS_PEDIDO = [
  "recebido",
  "em_analise",
  "confirmado",
  "em_andamento",
  "concluido",
  "cancelado",
] as const

export const ESTADOS_ABERTOS = ["recebido", "em_analise"]

export const ESTADOS_EM_CURSO = ["confirmado", "em_andamento"]

export const ESTADOS: Record<string, Texto> = {
  recebido: { pt: "Recebido", en: "Received", zh: "已接收" },
  em_analise: { pt: "Em análise", en: "Under review", zh: "审核中" },
  confirmado: { pt: "Confirmado", en: "Confirmed", zh: "已确认" },
  em_andamento: { pt: "Em andamento", en: "In progress", zh: "进行中" },
  concluido: { pt: "Concluído", en: "Completed", zh: "已完成" },
  cancelado: { pt: "Cancelado", en: "Cancelled", zh: "已取消" },
}

export const corDoEstado = (estado: string): CorEstado => {
  switch (estado) {
    case "recebido":
      return "blue"
    case "em_analise":
      return "orange"
    case "confirmado":
    case "em_andamento":
      return "purple"
    case "concluido":
      return "green"
    case "cancelado":
      return "red"
    default:
      return "grey"
  }
}

export async function pedirAdmin<T>(caminho: string): Promise<T> {
  const resposta = await fetch(caminho, { credentials: "include" })
  if (!resposta.ok) {
    throw new Error(`HTTP ${resposta.status}`)
  }
  return (await resposta.json()) as T
}

export async function carregarPedidosServico(): Promise<PedidoServico[]> {
  const dados = await pedirAdmin<{ service_requests: PedidoServico[] }>(
    "/admin/service-requests"
  )
  return Array.isArray(dados.service_requests) ? dados.service_requests : []
}

export async function carregarEncomendas(limite = 100): Promise<Encomenda[]> {
  const campos = [
    "id",
    "display_id",
    "status",
    "payment_status",
    "fulfillment_status",
    "total",
    "currency_code",
    "created_at",
    "email",
  ].join(",")

  const dados = await pedirAdmin<{ orders: Encomenda[] }>(
    `/admin/orders?limit=${limite}&order=-created_at&fields=${campos}`
  )
  return Array.isArray(dados.orders) ? dados.orders : []
}

export async function carregarStockBaixo(): Promise<ArtigoStockBaixo[]> {
  const dados = await pedirAdmin<{ inventory_items: ArtigoStock[] }>(
    "/admin/inventory-items?limit=200&fields=id,sku,title,stocked_quantity,reserved_quantity"
  )
  const itens = Array.isArray(dados.inventory_items) ? dados.inventory_items : []

  return itens
    .map((item) => ({
      ...item,
      disponivel:
        Number(item.stocked_quantity) - Number(item.reserved_quantity),
    }))
    .filter((item) => item.disponivel <= LIMITE_STOCK_BAIXO)
    .sort((a, b) => a.disponivel - b.disponivel)
}

export const encomendaPorSatisfazer = (encomenda: Encomenda) =>
  encomenda.status !== "canceled" &&
  !["fulfilled", "shipped", "delivered", "canceled"].includes(
    encomenda.fulfillment_status
  )
