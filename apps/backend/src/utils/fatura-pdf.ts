import fs from "fs"
import path from "path"

import PDFDocument from "pdfkit"

type ItemFatura = {
  descricao: string
  quantidade: number
  precoUnitario: number
  total: number
}

export type DadosFatura = {
  numero: number | string
  data: Date
  moeda: string
  cliente: { nome: string; telefone: string }
  itens: ItemFatura[]
  total: number
}

export function dinheiro(valor: number, moeda: string) {
  const [inteiro, decimais] = valor.toFixed(2).split(".")
  const milhares = inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, " ")
  const simbolo = moeda.toUpperCase() === "AOA" ? "Kz" : moeda.toUpperCase()
  return `${milhares},${decimais} ${simbolo}`
}

export function gerarFaturaPdf(d: DadosFatura): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: "A4", margin: 50 })
    const partes: Buffer[] = []
    doc.on("data", (c: Buffer) => partes.push(c))
    doc.on("end", () => resolve(Buffer.concat(partes)))
    doc.on("error", reject)

    const caminhoLogo = path.resolve(process.cwd(), "static", "logo.png")
    const linhas = [
      process.env.EMPRESA_NIF ? `NIF: ${process.env.EMPRESA_NIF}` : "",
      process.env.EMPRESA_MORADA || "",
      process.env.EMPRESA_TELEFONE ? `Tel: ${process.env.EMPRESA_TELEFONE}` : "",
    ].filter(Boolean)

    let y = 76
    if (fs.existsSync(caminhoLogo)) {
      doc.image(caminhoLogo, 50, 45, { width: 130 })
      y = 96
    }

    doc.font("Helvetica").fontSize(9).fillColor("#555")
    for (const l of linhas) {
      doc.text(l, 50, y)
      y += 12
    }

    doc.font("Helvetica-Bold").fontSize(16).fillColor("#000")
    doc.text(`FATURA PROFORMA Nº ${d.numero}`, 50, 140)
    doc.font("Helvetica").fontSize(10)
    doc.text(`Data: ${d.data.toLocaleDateString("pt-PT")}`, 50, 164)
    doc.text(`Cliente: ${d.cliente.nome}`, 50, 180)
    doc.text(`Telefone: ${d.cliente.telefone}`, 50, 194)

    y = 230
    doc.font("Helvetica-Bold").fontSize(10)
    doc.text("Descrição", 50, y)
    doc.text("Qtd", 320, y, { width: 40, align: "right" })
    doc.text("Preço unit.", 365, y, { width: 90, align: "right" })
    doc.text("Total", 460, y, { width: 85, align: "right" })
    doc.moveTo(50, y + 15).lineTo(545, y + 15).stroke()
    y += 25

    doc.font("Helvetica")
    for (const it of d.itens) {
      const altura = Math.max(
        20,
        doc.heightOfString(it.descricao, { width: 260 }) + 6
      )
      if (y + altura > 760) {
        doc.addPage()
        y = 50
      }
      doc.text(it.descricao, 50, y, { width: 260 })
      doc.text(String(it.quantidade), 320, y, { width: 40, align: "right" })
      doc.text(dinheiro(it.precoUnitario, d.moeda), 365, y, {
        width: 90,
        align: "right",
      })
      doc.text(dinheiro(it.total, d.moeda), 460, y, {
        width: 85,
        align: "right",
      })
      y += altura
    }

    doc.moveTo(50, y + 5).lineTo(545, y + 5).stroke()
    doc.font("Helvetica-Bold").fontSize(12)
    doc.text(`Total: ${dinheiro(d.total, d.moeda)}`, 50, y + 15, {
      width: 495,
      align: "right",
    })

    doc.font("Helvetica").fontSize(8).fillColor("#666")
    doc.text(
      "Documento informativo, sem valor fiscal. A fatura fiscal será emitida pela empresa.",
      50,
      y + 50,
      { width: 495 }
    )

    doc.end()
  })
}