"use client"

import { useState } from "react"
import { CheckCircle2, ShoppingBag } from "lucide-react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { enviarSolicitacao } from "@lib/data/solicitacao"
import { t, type Idioma } from "@lib/i18n/dicionario"
import { linkWhatsApp } from "@lib/whatsapp"

const campo = "field"
const rotulo =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-grey-50"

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
      <div className="surface-card flex flex-col items-center gap-4 p-6 text-center sm:p-10">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
          <CheckCircle2 size={30} aria-hidden />
        </span>
        <h2 className="text-xl font-semibold text-ink sm:text-2xl">
          {t(idioma, "solicitacao_enviada")}
        </h2>
        <p className="max-w-md text-sm leading-6 text-grey-60">
          {t(idioma, "pedido_n")}{" "}
          <strong className="text-ink">{pedido.numero}</strong>.{" "}
          {t(idioma, "acompanhar")}
        </p>

        <div className="mt-2 flex w-full max-w-xs flex-col items-center gap-3">
          <a
            href={linkWhatsApp(mensagem)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full"
          >
            {t(idioma, "enviar_whatsapp")}
          </a>
          <p className="text-xs text-grey-50">{t(idioma, "whatsapp_ajuda")}</p>

          <a href={linkFatura} className="btn-secondary w-full">
            {t(idioma, "descarregar_fatura")}
          </a>
          <LocalizedClientLink href="/pedidos" className="btn-secondary w-full">
            {t(idioma, "ir_pedidos")}
          </LocalizedClientLink>
        </div>
      </div>
    )
  }

  if (vazio) {
    return (
      <div className="surface-muted flex flex-col items-center gap-4 px-6 py-16 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm">
          <ShoppingBag size={26} aria-hidden />
        </span>
        <h2 className="text-lg font-semibold text-ink">
          {t(idioma, "carrinho_vazio")}
        </h2>
        <p className="max-w-sm text-sm text-grey-60">
          {t(idioma, "carrinho_vazio_texto")}
        </p>
        <LocalizedClientLink href="/catalogo" className="btn-primary mt-1">
          {t(idioma, "ver_catalogo")}
        </LocalizedClientLink>
      </div>
    )
  }

  return (
    <form onSubmit={submeter} className="surface-card p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-ink">
        {t(idioma, "info_cliente")}
      </h2>
      <p className="mt-1 text-sm text-grey-60">
        {t(idioma, "pedido_orcamento_nota")}
      </p>

      <div className="mt-5 grid gap-5">
        <div>
          <label className={rotulo} htmlFor="solicitacao-nome">
            {t(idioma, "nome_cliente")}
          </label>
          <input
            id="solicitacao-nome"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className={campo}
          />
        </div>

        <div>
          <label className={rotulo} htmlFor="solicitacao-telefone">
            {t(idioma, "telefone")}
          </label>
          <input
            id="solicitacao-telefone"
            required
            type="tel"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            className={campo}
          />
        </div>
      </div>

      {erro && (
        <p className="mt-4 text-sm text-red-700" role="alert">
          {erro}
        </p>
      )}

      <button
        type="submit"
        disabled={enviando}
        className="btn-primary mt-6 h-12 w-full text-base"
      >
        {enviando ? t(idioma, "a_enviar") : t(idioma, "enviar_solicitacao")}
      </button>
    </form>
  )
}
