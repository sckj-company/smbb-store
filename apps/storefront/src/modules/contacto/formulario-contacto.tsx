"use client"

import { useState } from "react"

import { t, type Idioma } from "@lib/i18n/dicionario"
import { linkWhatsApp } from "@lib/whatsapp"
import { Button } from "@modules/common/components/ui"

const rotulo = "mb-1 block text-sm font-medium text-ink"
const campo =
  "w-full rounded-lg border border-brand-200 bg-white px-3 py-2 text-sm text-ink focus:border-brand-500 focus:outline-none"

type Campo = "nome" | "telefone" | "assunto" | "mensagem"
type Erros = Partial<Record<Campo, string>>

function Erro({ texto }: { texto?: string }) {
  if (!texto) return null
  return (
    <p className="mt-1 text-sm text-red-700" role="alert">
      {texto}
    </p>
  )
}

export default function FormularioContacto({ idioma }: { idioma: Idioma }) {
  const [nome, setNome] = useState("")
  const [telefone, setTelefone] = useState("")
  const [assunto, setAssunto] = useState("")
  const [mensagem, setMensagem] = useState("")
  const [erros, setErros] = useState<Erros>({})
  const [enviado, setEnviado] = useState(false)

  function aoAlterar(
    campo: Campo,
    valor: string,
    definir: (valor: string) => void
  ) {
    definir(valor)
    setErros((anteriores) => ({ ...anteriores, [campo]: undefined }))
    setEnviado(false)
  }

  function submeter(evento: React.FormEvent) {
    evento.preventDefault()

    const novosErros: Erros = {}
    const obrigatorio = t(idioma, "campo_obrigatorio")
    const valores: Record<Campo, string> = {
      nome,
      telefone,
      assunto,
      mensagem,
    }

    for (const campo of Object.keys(valores) as Campo[]) {
      if (!valores[campo].trim()) {
        novosErros[campo] = obrigatorio
      } else if (campo === "nome" && valores.nome.trim().length < 3) {
        novosErros.nome = t(idioma, "nome_invalido")
      }
    }

    const digitos = telefone.replace(/\D/g, "")
    if (
      telefone.trim() &&
      (!/^[+]?[\d\s()\-]+$/.test(telefone.trim()) ||
        digitos.length < 9 ||
        digitos.length > 15)
    ) {
      novosErros.telefone = t(idioma, "telefone_invalido")
    }

    setErros(novosErros)
    if (Object.keys(novosErros).length > 0) return

    const texto = [
      `*${t(idioma, "contacto")}*`,
      `${t(idioma, "nome")}: ${nome}`,
      `${t(idioma, "telefone")}: ${telefone}`,
      `${t(idioma, "assunto")}: ${assunto}`,
      "",
      `${t(idioma, "mensagem")}: ${mensagem}`,
    ].join("\n")

    setEnviado(true)
    window.open(linkWhatsApp(texto), "_blank", "noopener,noreferrer")
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="mb-8 border-l-4 border-brand-600 pl-4 text-3xl font-semibold text-ink">
        {t(idioma, "contacto")}
      </h1>

      <div className="grid items-start gap-8 medium:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <form
          onSubmit={submeter}
          noValidate
          className="space-y-6 rounded-xl border border-brand-100 bg-white p-6 shadow-elevation-card-rest small:p-8"
        >
          {enviado && (
            <p
              role="status"
              className="rounded-lg border border-brand-100 bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700"
            >
              {t(idioma, "mensagem_enviada")}
            </p>
          )}

          <div>
            <label className={rotulo} htmlFor="contacto-nome">
              {t(idioma, "nome")}
            </label>
            <input
              id="contacto-nome"
              value={nome}
              onChange={(evento) =>
                aoAlterar("nome", evento.target.value, setNome)
              }
              className={campo}
              aria-invalid={Boolean(erros.nome)}
            />
            <Erro texto={erros.nome} />
          </div>

          <div>
            <label className={rotulo} htmlFor="contacto-telefone">
              {t(idioma, "telefone")}
            </label>
            <input
              id="contacto-telefone"
              type="tel"
              value={telefone}
              onChange={(evento) =>
                aoAlterar("telefone", evento.target.value, setTelefone)
              }
              className={campo}
              aria-invalid={Boolean(erros.telefone)}
            />
            <Erro texto={erros.telefone} />
          </div>

          <div>
            <label className={rotulo} htmlFor="contacto-assunto">
              {t(idioma, "assunto")}
            </label>
            <input
              id="contacto-assunto"
              value={assunto}
              onChange={(evento) =>
                aoAlterar("assunto", evento.target.value, setAssunto)
              }
              className={campo}
              aria-invalid={Boolean(erros.assunto)}
            />
            <Erro texto={erros.assunto} />
          </div>

          <div>
            <label className={rotulo} htmlFor="contacto-mensagem">
              {t(idioma, "mensagem")}
            </label>
            <textarea
              id="contacto-mensagem"
              rows={6}
              value={mensagem}
              onChange={(evento) =>
                aoAlterar("mensagem", evento.target.value, setMensagem)
              }
              className={campo}
              aria-invalid={Boolean(erros.mensagem)}
            />
            <Erro texto={erros.mensagem} />
          </div>

          <Button type="submit" size="large" className="w-full">
            {t(idioma, "enviar")}
          </Button>
        </form>

        <div className="text-sm leading-relaxed text-grey-60">
          <h2 className="text-lg font-semibold text-ink">
            {t(idioma, "localizacao")}
          </h2>
          <p className="mt-2 whitespace-pre-line">
            {t(idioma, "endereco_smbb")}
          </p>

          <h2 className="mt-6 text-lg font-semibold text-ink">
            {t(idioma, "contacto")}
          </h2>
          <p className="mt-2">{t(idioma, "telefone_smbb")}</p>

          <h2 className="mt-6 text-lg font-semibold text-ink">
            {t(idioma, "horario")}
          </h2>
          <p className="mt-2 whitespace-pre-line">
            {t(idioma, "horario_smbb")}
          </p>
        </div>
      </div>
    </div>
  )
}
