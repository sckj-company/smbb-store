"use client"

import { useState } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { enviarSolicitacao } from "@lib/data/solicitacao"
import { t, type Idioma } from "@lib/i18n/dicionario"
import { linkWhatsApp } from "@lib/whatsapp"

const campo = "w-full rounded border border-brand-200 px-3 py-2 focus-brand"
const rotulo = "mb-1 block text-sm font-medium text-ink"

type Pedido = { numero: number; id: string; telefone: string; nome: string }

export default function SolicitacaoForm({
  vazio,
  idioma,
  resumo = "",
}: {
  vazio: boolean
  idioma: Idioma
  resumo?: string
}) {
  const [nome, setNome] = useState("")
  const [telefone, setTelefone] = useState("")
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [pedido, setPedido] = useState<Pedido | null>(null)

  async function submeter(e: React.FormEvent) {
    e.preventDefault()
    setErro(null)
    setEnviando(true)
    const r = await enviarSolicitacao({ nome, telefone })
    setEnviando(false)
    if (r.ok) setPedido({ numero: r.numero, id: r.id, telefone, nome })
    else setErro(r.erro)
  }

  if (pedido) {
    const linkFatura = `/api/fatura?id=${encodeURIComponent(
      pedido.id
    )}&telefone=${encodeURIComponent(pedido.telefone)}`
    const origem = typeof window !== "undefined" ? window.location.origin : ""

    const mensagem = [
      `*Pedido de compra nº ${pedido.numero}*`,
      `Cliente: ${pedido.nome}`,
      `Telefone: ${pedido.telefone}`,
      ...(resumo ? ["", resumo] : []),
      "",
      `Fatura: ${origem}${linkFatura}`,
    ].join("\n")

    return (
      <div className="brand-card text-center">
        <h2 className="text-xl font-semibold mb-2">
          {t(idioma, "solicitacao_enviada")}
        </h2>
        <p className="mb-6 text-grey-60">
          {t(idioma, "pedido_n")} <strong>{pedido.numero}</strong>.{" "}
          {t(idioma, "acompanhar")}
        </p>
        <div className="flex flex-col gap-3 items-center">
          <a
            href={linkWhatsApp(mensagem)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            {t(idioma, "enviar_whatsapp")}
          </a>
          <p className="text-sm text-grey-60 max-w-xs">
            {t(idioma, "whatsapp_ajuda")}
          </p>

          <a href={linkFatura} className="btn-secondary">
            {t(idioma, "descarregar_fatura")}
          </a>
          <LocalizedClientLink href="/pedidos" className="btn-secondary">
            {t(idioma, "ir_pedidos")}
          </LocalizedClientLink>
        </div>
      </div>
    )
  }

  if (vazio) {
    return (
      <div className="brand-card text-center">
        <h2 className="text-xl font-semibold mb-4">
          {t(idioma, "carrinho_vazio")}
        </h2>
        <LocalizedClientLink
          href="/catalogo"
          className="inline-block border rounded px-6 py-2 hover:shadow-md"
        >
          {t(idioma, "ver_catalogo")}
        </LocalizedClientLink>
      </div>
    )
  }

  return (
    <form onSubmit={submeter} className="brand-card">
      <h2 className="text-lg font-semibold mb-4">
        {t(idioma, "info_cliente")}
      </h2>

      <div className="mb-4">
        <label className={rotulo}>{t(idioma, "nome_cliente")}</label>
        <input
          required
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className={campo}
        />
      </div>

      <div className="mb-6">
        <label className={rotulo}>{t(idioma, "telefone")}</label>
        <input
          required
          type="tel"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          className={campo}
        />
      </div>

      {erro && <p className="mb-4 text-red-700">{erro}</p>}

      <button
        type="submit"
        disabled={enviando}
        className="btn-primary w-full"
      >
        {enviando ? t(idioma, "a_enviar") : t(idioma, "enviar_solicitacao")}
      </button>
    </form>
  )
}