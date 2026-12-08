"use client"

import { FaWhatsapp } from "react-icons/fa"

export default function WhatsAppFloat() {
  // Substitua pelo número real da empresa (com código do país, ex: 244 para Angola)
  // Não coloque o "+" nem espaços.
  const numeroWhatsApp = "244951116116" 
  const mensagem = "Olá! Gostaria de saber mais sobre os vossos produtos e serviços."

  const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg transition-transform hover:scale-110"
    >
      <FaWhatsapp size={32} />
    </a>
  )
}