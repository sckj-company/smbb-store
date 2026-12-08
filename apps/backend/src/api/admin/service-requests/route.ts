import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { SERVICE_REQUEST_MODULE } from "../../../modules/service-request"
import type ServiceRequestModuleService from "../../../modules/service-request/service"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const service: ServiceRequestModuleService =
    req.scope.resolve(SERVICE_REQUEST_MODULE)

  const service_requests = await service.listServiceRequests(
    {},
    { order: { created_at: "DESC" }, take: 200 }
  )

  return res.json({ service_requests })
}