import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { SERVICE_REQUEST_MODULE } from "../../../../modules/service-request"
import type ServiceRequestModuleService from "../../../../modules/service-request/service"

const ESTADOS = [
  "recebido",
  "em_analise",
  "confirmado",
  "em_andamento",
  "concluido",
  "cancelado",
] as const
type Estado = (typeof ESTADOS)[number]

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const { id } = req.params
  const { estado } = (req.body ?? {}) as { estado?: string }

  if (!estado || !(ESTADOS as readonly string[]).includes(estado)) {
    return res.status(400).json({ message: "Estado inválido." })
  }

  const service: ServiceRequestModuleService =
    req.scope.resolve(SERVICE_REQUEST_MODULE)

  const service_request = await service.updateServiceRequests({
    id,
    estado: estado as Estado,
  })

  return res.json({ service_request })
}