const NUMERO = (
  process.env.NEXT_PUBLIC_WHATSAPP_EMPRESA || "244951116116"
).replace(/\D/g, "")

export function linkWhatsApp(texto: string): string {
  return `https://wa.me/${NUMERO}?text=${encodeURIComponent(texto)}`
}