"use client"

import { useState } from "react"
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react"

import { t, type Idioma } from "@lib/i18n/dicionario"
import { linkWhatsApp } from "@lib/whatsapp"
import { Button } from "@modules/common/components/ui"
import PageHero from "@modules/common/components/page-hero"

const rotulo = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-grey-50"
const campo = "field"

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
    <div className="min-h-screen bg-[#f7f9fc] pb-16">
      <PageHero
        eyebrow={t(idioma, "contacto")}
        title={t(idioma, "contacto_hero_titulo")}
        description={t(idioma, "contacto_hero_texto")}
        breadcrumbLabel={t(idioma, "navegacao_breadcrumb")}
        breadcrumbs={[
          { label: t(idioma, "inicio"), href: "/" },
          { label: t(idioma, "contacto") },
        ]}
      />

      <div className="section-container py-8 sm:py-10">
        <div className="grid items-start gap-6 medium:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <form
            onSubmit={submeter}
            noValidate
            className="surface-card space-y-5 p-5 sm:p-8"
          >
            <h2 className="text-lg font-semibold text-ink">
              {t(idioma, "enviar_mensagem")}
            </h2>

            {enviado && (
              <p
                role="status"
                className="rounded-xl border border-brand-100 bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700"
              >
                {t(idioma, "mensagem_enviada")}
              </p>
            )}

            <div className="grid gap-5 xsmall:grid-cols-2">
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

          <aside className="surface-card flex flex-col gap-5 p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-ink">
              {t(idioma, "contacto_info_titulo")}
            </h2>

            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <MapPin size={17} aria-hidden />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-grey-40">
                  {t(idioma, "localizacao")}
                </p>
                <p className="mt-0.5 whitespace-pre-line text-sm text-grey-70">
                  {t(idioma, "endereco_smbb")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <Phone size={17} aria-hidden />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-grey-40">
                  {t(idioma, "telefone")}
                </p>
                <a
                  href={`tel:${t(idioma, "telefone_smbb").replace(/\s/g, "")}`}
                  className="mt-0.5 block text-sm font-medium text-brand-700 hover:underline"
                >
                  {t(idioma, "telefone_smbb")}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <Clock size={17} aria-hidden />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-grey-40">
                  {t(idioma, "horario")}
                </p>
                <p className="mt-0.5 whitespace-pre-line text-sm text-grey-70">
                  {t(idioma, "horario_smbb")}
                </p>
              </div>
            </div>

            <a
              href={linkWhatsApp(t(idioma, "contacto"))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary mt-1 w-full"
            >
              <MessageCircle size={16} />
              {t(idioma, "whatsapp_direto")}
            </a>
          </aside>
        </div>
      </div>
    </div>
  )
}
