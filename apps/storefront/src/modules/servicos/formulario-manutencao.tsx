"use client"

import { useState } from "react"
import { CheckCircle2, MessageCircle } from "lucide-react"

import { enviarPedidoServico } from "@lib/data/service-requests"
import { t, type Idioma } from "@lib/i18n/dicionario"
import { linkWhatsApp } from "@lib/whatsapp"

type Props = { tipo: "recarga" | "preventiva_corretiva"; idioma: Idioma }

const campo =
  "field disabled:cursor-not-allowed disabled:bg-grey-5 disabled:text-grey-50"
const rotulo =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-grey-50"

export default function FormularioManutencao({ tipo, idioma }: Props) {
  const preventiva = tipo === "preventiva_corretiva"

  const [quilos, setQuilos] = useState("")
  const [estadoExtintor, setEstadoExtintor] = useState("")
  const [componentes, setComponentes] = useState("")
  const [nome, setNome] = useState("")
  const [telefone, setTelefone] = useState("")
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [referencia, setReferencia] = useState<string | null>(null)
  const [mensagem, setMensagem] = useState("")

  function montarMensagem(ref: string) {
    return [
      "*Pedido de serviço*",
      `Ref.: ${ref}`,
      `Serviço: ${preventiva ? "Preventiva e Corretiva" : "Recarga de extintor"}`,
      `Extintor: ${quilos} Kg • Pó Químico`,
      preventiva ? `Estado: ${estadoExtintor}` : "",
      preventiva && componentes ? `Substituir: ${componentes}` : "",
      `Cliente: ${nome}`,
      `Telefone: ${telefone}`,
    ]
      .filter(Boolean)
      .join("\n")
  }

  async function submeter(e: React.FormEvent) {
    e.preventDefault()
    setErro(null)
    setEnviando(true)

    const r = await enviarPedidoServico({
      tipo,
      quilos,
      estado_extintor: preventiva ? estadoExtintor : undefined,
      componentes: preventiva ? componentes : undefined,
      nome_cliente: nome,
      telefone,
    })

    setEnviando(false)
    if (r.ok) {
      const ref = r.id.slice(-8).toUpperCase()
      setMensagem(montarMensagem(ref))
      setReferencia(ref)
      setQuilos("")
      setEstadoExtintor("")
      setComponentes("")
      setNome("")
      setTelefone("")
    } else {
      setErro(r.erro)
    }
  }

  if (referencia) {
    return (
      <div
        className="surface-card flex flex-col items-center gap-4 p-6 text-center sm:p-10"
        role="status"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
          <CheckCircle2 size={30} aria-hidden />
        </span>
        <h2 className="text-xl font-semibold text-ink sm:text-2xl">
          {t(idioma, "pedido_enviado")}
        </h2>
        <p className="max-w-md text-sm leading-6 text-grey-60">
          {t(idioma, "referencia")}:{" "}
          <strong className="text-ink">{referencia}</strong>.{" "}
          {t(idioma, "contacto_breve")}
        </p>
        <div className="flex w-full max-w-xs flex-col items-center gap-3">
          <a
            href={linkWhatsApp(mensagem)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full"
          >
            <MessageCircle size={16} />
            {t(idioma, "enviar_whatsapp")}
          </a>
          <p className="text-xs text-grey-50">{t(idioma, "whatsapp_ajuda")}</p>
          <button
            type="button"
            onClick={() => setReferencia(null)}
            className="btn-secondary w-full"
          >
            {t(idioma, "novo_pedido")}
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submeter} className="surface-card p-5 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
          1
        </span>
        <h2 className="text-lg font-semibold text-ink">
          {t(idioma, "info_extintor")}
        </h2>
      </div>

      <div className="mt-5 grid gap-4 xsmall:grid-cols-2">
        <div>
          <label className={rotulo} htmlFor="extintor-quilos">
            {t(idioma, "quilos")}
          </label>
          <input
            id="extintor-quilos"
            type="number"
            min="0.5"
            step="0.5"
            required
            value={quilos}
            onChange={(e) => setQuilos(e.target.value)}
            className={campo}
          />
        </div>

        <div>
          <label className={rotulo} htmlFor="extintor-tipo">
            {t(idioma, "tipo")}
          </label>
          <input
            id="extintor-tipo"
            value={t(idioma, "po_quimico")}
            readOnly
            className={`${campo} bg-grey-5`}
          />
        </div>
      </div>

      {preventiva && (
        <div className="mt-4 grid gap-4">
          <div>
            <label className={rotulo} htmlFor="extintor-estado">
              {t(idioma, "estado_extintor")}
            </label>
            <input
              id="extintor-estado"
              required
              value={estadoExtintor}
              onChange={(e) => setEstadoExtintor(e.target.value)}
              className={campo}
            />
          </div>
          <div>
            <label className={rotulo} htmlFor="extintor-componentes">
              {t(idioma, "componentes")}
            </label>
            <textarea
              id="extintor-componentes"
              rows={3}
              value={componentes}
              onChange={(e) => setComponentes(e.target.value)}
              className={campo}
            />
          </div>
        </div>
      )}

      <div className="mt-8 flex items-center gap-3 border-t border-grey-10 pt-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
          2
        </span>
        <h2 className="text-lg font-semibold text-ink">
          {t(idioma, "info_cliente")}
        </h2>
      </div>

      <div className="mt-5 grid gap-4 xsmall:grid-cols-2">
        <div>
          <label className={rotulo} htmlFor="cliente-nome">
            {t(idioma, "nome")}
          </label>
          <input
            id="cliente-nome"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className={campo}
          />
        </div>

        <div>
          <label className={rotulo} htmlFor="cliente-telefone">
            {t(idioma, "telefone")}
          </label>
          <input
            id="cliente-telefone"
            required
            type="tel"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            className={campo}
          />
        </div>
      </div>

      {erro && (
        <p
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {erro}
        </p>
      )}

      <button
        type="submit"
        disabled={enviando}
        aria-busy={enviando}
        className="btn-primary mt-6 h-12 w-full text-base disabled:opacity-60"
      >
        {enviando ? t(idioma, "a_enviar") : t(idioma, "solicitar")}
      </button>
    </form>
  )
}
