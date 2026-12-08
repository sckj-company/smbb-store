"use client"

import { useState } from "react"
import { enviarPedidoServico } from "@lib/data/service-requests"
import { t, type Idioma } from "@lib/i18n/dicionario"
import { linkWhatsApp } from "@lib/whatsapp"

type Props = { tipo: "recarga" | "preventiva_corretiva"; idioma: Idioma }

const campo = "w-full border rounded px-3 py-2"
const rotulo = "block text-sm font-medium mb-1"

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
      <div className="border rounded-lg p-8 text-center">
        <h2 className="text-xl font-semibold mb-2">
          {t(idioma, "pedido_enviado")}
        </h2>
        <p className="text-gray-600 mb-6">
          {t(idioma, "referencia")}: <strong>{referencia}</strong>.{" "}
          {t(idioma, "contacto_breve")}
        </p>
        <div className="flex flex-col gap-3 items-center">
          <a
            href={linkWhatsApp(mensagem)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-green-600 text-white rounded px-6 py-2"
          >
            {t(idioma, "enviar_whatsapp")}
          </a>
          <p className="text-gray-500 text-sm max-w-xs">
            {t(idioma, "whatsapp_ajuda")}
          </p>
          <button
            type="button"
            onClick={() => setReferencia(null)}
            className="border rounded px-6 py-2 hover:shadow-md"
          >
            {t(idioma, "novo_pedido")}
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submeter} className="border rounded-lg p-8">
      <h2 className="text-lg font-semibold mb-4">
        {t(idioma, "info_extintor")}
      </h2>

      <div className="mb-4">
        <label className={rotulo}>{t(idioma, "quilos")}</label>
        <input
          type="number"
          min="0.5"
          step="0.5"
          required
          value={quilos}
          onChange={(e) => setQuilos(e.target.value)}
          className={campo}
        />
      </div>

      <div className="mb-4">
        <label className={rotulo}>{t(idioma, "tipo")}</label>
        <input
          value={t(idioma, "po_quimico")}
          readOnly
          className={`${campo} bg-gray-100`}
        />
      </div>

      {preventiva && (
        <>
          <div className="mb-4">
            <label className={rotulo}>{t(idioma, "estado_extintor")}</label>
            <input
              required
              value={estadoExtintor}
              onChange={(e) => setEstadoExtintor(e.target.value)}
              className={campo}
            />
          </div>
          <div className="mb-4">
            <label className={rotulo}>{t(idioma, "componentes")}</label>
            <textarea
              rows={3}
              value={componentes}
              onChange={(e) => setComponentes(e.target.value)}
              className={campo}
            />
          </div>
        </>
      )}

      <h2 className="text-lg font-semibold mt-8 mb-4">
        {t(idioma, "info_cliente")}
      </h2>

      <div className="mb-4">
        <label className={rotulo}>{t(idioma, "nome")}</label>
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

      {erro && <p className="text-red-600 mb-4">{erro}</p>}

      <button
        type="submit"
        disabled={enviando}
        className="w-full bg-black text-white rounded px-6 py-3 disabled:opacity-50"
      >
        {enviando ? t(idioma, "a_enviar") : t(idioma, "solicitar")}
      </button>
    </form>
  )
}