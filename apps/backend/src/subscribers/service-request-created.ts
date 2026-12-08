import type { SubscriberArgs, SubscriberConfig } from "@medusajs/framework"
import { Modules } from "@medusajs/framework/utils" // <-- Adicione este import
import { SERVICE_REQUEST_MODULE } from "../modules/service-request"
import type ServiceRequestModuleService from "../modules/service-request/service"

export default async function serviceRequestCreatedHandler({
  event: { data },
  container,
}: SubscriberArgs<{ id: string }>) {
  console.log("[service-request] 1) subscriber recebeu:", data.id)

  try {
    const service: ServiceRequestModuleService =
      container.resolve(SERVICE_REQUEST_MODULE)
    const pedido = await service.retrieveServiceRequest(data.id)
    console.log("[service-request] 2) pedido lido:", pedido.nome_cliente)

    const tipo =
      pedido.tipo === "recarga" ? "Recarga" : "Preventiva e Corretiva"

    // --- INÍCIO DA CORREÇÃO ---
    const notificationModuleService = container.resolve(Modules.NOTIFICATION)

    await notificationModuleService.createNotifications({
      to: "", // String vazia notifica todos os admins
      channel: "feed", // Canal do painel do admin
      template: "admin-ui", // Template obrigatório para o Admin
      data: {
        title: "Novo pedido de serviço",
        description: `${tipo} • ${pedido.quilos} Kg • ${pedido.nome_cliente} • ${pedido.telefone}`,
      },
    })
    // --- FIM DA CORREÇÃO ---

    console.log("[service-request] 3) notificação criada com sucesso")
  } catch (e) {
    console.error("[service-request] ERRO:", (e as Error)?.message ?? e)
  }
}

export const config: SubscriberConfig = {
  event: "service-request.created",
}