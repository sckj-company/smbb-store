import { model } from "@medusajs/framework/utils"

export const ServiceRequest = model.define("service_request", {
  id: model.id().primaryKey(),
  tipo: model.enum(["recarga", "preventiva_corretiva"]),
  quilos: model.float(),
  tipo_extintor: model.text().default("Pó Químico"),
  estado_extintor: model.text().nullable(),
  componentes: model.text().nullable(),
  nome_cliente: model.text(),
  telefone: model.text(),
  estado: model
    .enum([
      "recebido",
      "em_analise",
      "confirmado",
      "em_andamento",
      "concluido",
      "cancelado",
    ])
    .default("recebido"),
})