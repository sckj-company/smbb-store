import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { gerarFaturaPdf } from "../../../../utils/fatura-pdf"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const { id } = req.params
  const digitos = String(req.query.telefone ?? "").replace(/\D/g, "")

  if (!id || digitos.length < 9) {
    return res.status(400).json({ message: "Pedido inválido." })
  }

  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const { data } = await query.graph({
    entity: "order",
    fields: [
      "id",
      "display_id",
      "created_at",
      "currency_code",
      "total",
      "shipping_address.*",
      "items.*",
    ],
    filters: { id },
  })


  const order: any = data[0]
  const telefoneDoPedido = String(order?.shipping_address?.phone ?? "").replace(
    /\D/g,
    ""
  )

  // Só entrega a fatura a quem conhece o telefone do pedido
  if (!order || telefoneDoPedido !== digitos) {
    return res.status(404).json({ message: "Pedido não encontrado." })
  }

  const itens = (order.items ?? []).map((it: any) => {
    const quantidade = Number(it.quantity)
    const precoUnitario = Number(it.unit_price)
    return {
      descricao: it.product_title || it.title,
      quantidade,
      precoUnitario,
      total: quantidade * precoUnitario,
    }
  })
  const soma = itens.reduce((s: number, i: { total: number }) => s + i.total, 0)

  const nome = [
    order.shipping_address?.first_name,
    order.shipping_address?.last_name === "-"
      ? ""
      : order.shipping_address?.last_name,
  ]
    .filter(Boolean)
    .join(" ")

  const pdf = await gerarFaturaPdf({
    numero: order.display_id,
    data: new Date(order.created_at),
    moeda: order.currency_code,
    cliente: { nome, telefone: order.shipping_address?.phone ?? "" },
    itens,
    total: Number(order.total ?? soma),
  })

  res.setHeader("Content-Type", "application/pdf")
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="fatura-proforma-${order.display_id}.pdf"`
  )
  return res.status(200).end(pdf)
}