import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { SERVICE_REQUEST_MODULE } from "../../../modules/service-request"
import type ServiceRequestModuleService from "../../../modules/service-request/service"
import { Modules } from "@medusajs/framework/utils"


type Body = {
  tipo?: string
  quilos?: number | string
  estado_extintor?: string
  componentes?: string
  nome_cliente?: string
  telefone?: string
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const body = (req.body ?? {}) as Body

  const tipo = body.tipo
  const quilos = Number(body.quilos)
  const nome = (body.nome_cliente ?? "").toString().trim()
  const telefone = (body.telefone ?? "").toString().trim()
  const digitos = telefone.replace(/\D/g, "")

  if (tipo !== "recarga" && tipo !== "preventiva_corretiva") {
    return res.status(400).json({ message: "Tipo de serviço inválido." })
  }
  if (!Number.isFinite(quilos) || quilos <= 0 || quilos > 100) {
    return res.status(400).json({ message: "Indique os quilos do extintor." })
  }
  if (nome.length < 2 || nome.length > 100) {
    return res.status(400).json({ message: "Indique o seu nome." })
  }
  if (digitos.length < 9 || digitos.length > 15) {
    return res.status(400).json({ message: "Número de telefone inválido." })
  }

  const service: ServiceRequestModuleService =
    req.scope.resolve(SERVICE_REQUEST_MODULE)

  const preventiva = tipo === "preventiva_corretiva"
  const estadoExtintor = (body.estado_extintor ?? "").toString().trim()
  const componentes = (body.componentes ?? "").toString().trim()

  const created = await service.createServiceRequests({
    tipo,
    quilos,
    tipo_extintor: "Pó Químico",
    estado_extintor:
      preventiva && estadoExtintor ? estadoExtintor.slice(0, 200) : null,
    componentes:
      preventiva && componentes ? componentes.slice(0, 500) : null,
    nome_cliente: nome,
    telefone,
    estado: "recebido",
  })
  console.log("[service-request] pedido criado, a emitir evento:", created.id)
    try {
    const eventBus = req.scope.resolve(Modules.EVENT_BUS)
    await eventBus.emit({
      name: "service-request.created",
      data: { id: created.id },
    })
  } catch (e) {
    console.error("Falha ao emitir service-request.created", e)
  }

  return res.status(201).json({ service_request: created })
}