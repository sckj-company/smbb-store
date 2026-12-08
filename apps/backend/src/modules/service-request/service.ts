import { MedusaService } from "@medusajs/framework/utils"
import { ServiceRequest } from "./models/service-request"

class ServiceRequestModuleService extends MedusaService({
  ServiceRequest,
}) {}

export default ServiceRequestModuleService