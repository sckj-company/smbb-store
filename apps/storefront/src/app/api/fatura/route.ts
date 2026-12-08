import { NextRequest } from "next/server"

const BACKEND = process.env.MEDUSA_BACKEND_URL || "http://localhost:9000"
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || ""

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id") ?? ""
  const telefone = req.nextUrl.searchParams.get("telefone") ?? ""

  const res = await fetch(
    `${BACKEND}/store/invoices/${encodeURIComponent(
      id
    )}?telefone=${encodeURIComponent(telefone)}`,
    {
      headers: { "x-publishable-api-key": PUBLISHABLE_KEY },
      cache: "no-store",
    }
  )

  if (!res.ok) {
    return new Response("Fatura não encontrada.", { status: res.status })
  }

  return new Response(await res.arrayBuffer(), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        res.headers.get("content-disposition") ??
        'attachment; filename="fatura-proforma.pdf"',
    },
  })
}