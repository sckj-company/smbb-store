import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { SERVICE_REQUEST_MODULE } from "../../../modules/service-request"
import type ServiceRequestModuleService from "../../../modules/service-request/service"

const janela: number[] = []
const MAX_POR_MINUTO = 30

const soDigitos = (v: unknown) => String(v ?? "").replace(/\D/g, "")

const ESTADOS_SERVICO: Record<string, string> = {
  recebido: "Recebido",
  em_analise: "Em análise",
  confirmado: "Confirmado",
  em_andamento: "Em andamento",
  concluido: "Concluído",
  cancelado: "Cancelado",
}

function estadoCompra(o: any): string {
  const manual = o.metadata?.estado_pedido
  if (typeof manual === "string" && manual.trim()) return manual.trim()
  if (o.status === "canceled") return "Cancelado"
  if (o.status === "completed") return "Concluído"
  return "Recebido"
}

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  // Limite simples contra tentativas em massa
  const agora = Date.now()
  while (janela.length && agora - janela[0] > 60000) janela.shift()
  if (janela.length >= MAX_POR_MINUTO) {
    return res.status(429).json({
      message: "Demasiadas pesquisas. Tente novamente dentro de um minuto.",
    })
  }
  janela.push(agora)

  const digitos = soDigitos(req.query.telefone)
  if (digitos.length < 9) {
    return res
      .status(400)
      .json({ message: "Indique um número de telefone válido." })
  }
  const chave = digitos.slice(-9)

  // Compras
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const { data: orders } = await query.graph({
    entity: "order",
    fields: [
      "id",
      "display_id",
      "created_at",
      "status",
      "total",
      "currency_code",
      "metadata",
      "shipping_address.*",
      "items.*",
    ],
    pagination: { skip: 0, take: 500, order: { created_at: "DESC" } },
  })

  const compras = (orders as any[])
    .filter((o) => soDigitos(o.shipping_address?.phone).endsWith(chave))
    .map((o) => ({
      id: o.id,
      numero: o.display_id,
      data: o.created_at,
      total: Number(o.total ?? 0),
      moeda: o.currency_code,
      estado: estadoCompra(o),
      itens: (o.items ?? [])
        .map((i: any) => `${i.quantity} × ${i.product_title || i.title}`)
        .join(", "),
    }))

  // Pedidos de serviço
  const service: ServiceRequestModuleService =
    req.scope.resolve(SERVICE_REQUEST_MODULE)
  const todos = await service.listServiceRequests(
    {},
    { order: { created_at: "DESC" }, take: 500 }
  )

  const servicos = todos
    .filter((s) => soDigitos(s.telefone).endsWith(chave))
    .map((s) => ({
      ref: s.id.slice(-8).toUpperCase(),
      data: s.created_at,
      servico:
        s.tipo === "recarga" ? "Recarga de extintor" : "Preventiva e Corretiva",
      quilos: s.quilos,
      estado: ESTADOS_SERVICO[s.estado] ?? s.estado,
    }))

  return res.json({ compras, servicos })
}