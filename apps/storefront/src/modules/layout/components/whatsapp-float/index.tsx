"use client"

import { FaWhatsapp } from "react-icons/fa"

export default function WhatsAppFloat() {
  const numeroWhatsApp = "244951116116" 
  const mensagem = "Olá! Gostaria de saber mais sobre os vossos produtos e serviços."

  const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="focus-brand fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#168c4a] text-white shadow-lg shadow-[#168c4a]/25 transition-all hover:-translate-y-0.5 hover:bg-[#11763e] sm:bottom-6 sm:right-6"
    >
      <FaWhatsapp size={32} />
    </a>
  )
}