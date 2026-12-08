"use client"

import { useState } from "react"
import { pesquisarPedidos } from "@lib/data/pedidos"
import { t, tEstado, type Idioma } from "@lib/i18n/dicionario"

type Compra = {
  id: string
  numero: number
  data: string
  total: number
  moeda: string
  estado: string
  itens: string
}

type Servico = {
  ref: string
  data: string
  servico: string
  quilos: number
  estado: string
}

type Resultado = { compras: Compra[]; servicos: Servico[] }

const corDoEstado = (estado: string) => {
  switch (estado) {
    case "Recebido":
      return "bg-brand-50 text-brand-700"
    case "Em análise":
    case "Em preparação":
      return "bg-orange-100 text-orange-800"
    case "Confirmado":
    case "Em andamento":
      return "bg-purple-100 text-purple-800"
    case "Concluído":
    case "Entregue":
      return "bg-green-100 text-green-800"
    case "Cancelado":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const localeDe = (idioma: Idioma) =>
  idioma === "en" ? "en-GB" : idioma === "zh" ? "zh-CN" : "pt-PT"

export default function PesquisaPedidos({ idioma }: { idioma: Idioma }) {
  const [telefone, setTelefone] = useState("")
  const [telefonePesquisado, setTelefonePesquisado] = useState("")
  const [pesquisando, setPesquisando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [resultado, setResultado] = useState<Resultado | null>(null)

  const loc = localeDe(idioma)
  const dinheiro = (valor: number, moeda: string) =>
    new Intl.NumberFormat(loc, {
      style: "currency",
      currency: moeda.toUpperCase(),
    }).format(valor)
  const data = (iso: string) => new Date(iso).toLocaleDateString(loc)

  const Estado = ({ valor }: { valor: string }) => (
    <span
      className={`inline-block rounded px-2 py-1 text-xs font-medium ${corDoEstado(
        valor
      )}`}
    >
      {tEstado(idioma, valor)}
    </span>
  )

  const celula =
    "min-w-0 break-words py-2 pr-4 before:mr-2 before:font-medium before:text-grey-60 before:content-[attr(data-label)] small:before:content-none"

  async function pesquisar(e: React.FormEvent) {
    e.preventDefault()
    setErro(null)
    setResultado(null)
    setPesquisando(true)
    const r = await pesquisarPedidos(telefone)
    setPesquisando(false)
    if (r.ok) {
      setResultado(r.dados as Resultado)
      setTelefonePesquisado(telefone)
    } else {
      setErro(r.erro)
    }
  }

  const vazio =
    resultado &&
    resultado.compras.length === 0 &&
    resultado.servicos.length === 0

  return (
    <div>
      <form onSubmit={pesquisar} className="mb-8 flex flex-col gap-3 xsmall:flex-row">
        <input
          type="tel"
          required
          placeholder={t(idioma, "placeholder_telefone")}
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          className="min-w-0 w-full flex-1 rounded border border-brand-200 px-3 py-2 focus-brand"
        />
        <button type="submit" disabled={pesquisando} className="btn-primary w-full shrink-0 xsmall:w-auto">
          {pesquisando ? t(idioma, "a_pesquisar") : t(idioma, "pesquisar")}
        </button>
      </form>

      {erro && <p className="mb-4 text-red-700">{erro}</p>}

      {vazio && <p className="text-grey-60">{t(idioma, "sem_resultados")}</p>}

      {resultado && resultado.compras.length > 0 && (
        <div className="mb-10">
          <h2 className="mb-3 border-l-4 border-brand-600 pl-3 text-xl font-semibold text-ink">
            {t(idioma, "compras")}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead className="hidden small:table-header-group">
                <tr className="border-b border-brand-100 bg-brand-50/60">
                  <th className="py-2 pr-4 font-medium text-ink">{t(idioma, "col_n")}</th>
                  <th className="py-2 pr-4 font-medium text-ink">{t(idioma, "col_data")}</th>
                  <th className="py-2 pr-4 font-medium text-ink">{t(idioma, "col_produtos")}</th>
                  <th className="py-2 pr-4 font-medium text-ink">{t(idioma, "col_total")}</th>
                  <th className="py-2 pr-4 font-medium text-ink">{t(idioma, "col_estado")}</th>
                  <th className="py-2 font-medium text-ink">{t(idioma, "col_fatura")}</th>
                </tr>
              </thead>
              <tbody>
                {resultado.compras.map((c) => (
                  <tr
                    key={c.id}
                    className="grid grid-cols-2 gap-x-4 gap-y-1 border-b border-brand-100 py-3 hover:bg-brand-50 small:table-row small:gap-0 small:py-2"
                  >
                    <td data-label={t(idioma, "col_n")} className={celula}>
                      #{c.numero}
                    </td>
                    <td data-label={t(idioma, "col_data")} className={celula}>
                      {data(c.data)}
                    </td>
                    <td
                      data-label={t(idioma, "col_produtos")}
                      className={`${celula} col-span-2 small:col-auto`}
                    >
                      {c.itens}
                    </td>
                    <td data-label={t(idioma, "col_total")} className={celula}>
                      {dinheiro(c.total, c.moeda)}
                    </td>
                    <td data-label={t(idioma, "col_estado")} className={celula}>
                      <Estado valor={c.estado} />
                    </td>
                    <td
                      data-label={t(idioma, "col_fatura")}
                      className={`${celula} col-span-2 small:col-auto`}
                    >
                      <a
                        className="text-brand-700 underline hover:text-brand-800"
                        href={`/api/fatura?id=${encodeURIComponent(
                          c.id
                        )}&telefone=${encodeURIComponent(telefonePesquisado)}`}
                      >
                        PDF
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {resultado && resultado.servicos.length > 0 && (
        <div>
          <h2 className="mb-3 border-l-4 border-brand-600 pl-3 text-xl font-semibold text-ink">
            {t(idioma, "servicos")}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead className="hidden small:table-header-group">
                <tr className="border-b border-brand-100 bg-brand-50/60">
                  <th className="py-2 pr-4 font-medium text-ink">{t(idioma, "col_ref")}</th>
                  <th className="py-2 pr-4 font-medium text-ink">{t(idioma, "col_data")}</th>
                  <th className="py-2 pr-4 font-medium text-ink">{t(idioma, "col_servico")}</th>
                  <th className="py-2 pr-4 font-medium text-ink">{t(idioma, "col_extintor")}</th>
                  <th className="py-2 font-medium text-ink">{t(idioma, "col_estado")}</th>
                </tr>
              </thead>
              <tbody>
                {resultado.servicos.map((s) => (
                  <tr
                    key={s.ref}
                    className="grid grid-cols-2 gap-x-4 gap-y-1 border-b border-brand-100 py-3 hover:bg-brand-50 small:table-row small:gap-0 small:py-2"
                  >
                    <td data-label={t(idioma, "col_ref")} className={celula}>
                      {s.ref}
                    </td>
                    <td data-label={t(idioma, "col_data")} className={celula}>
                      {data(s.data)}
                    </td>
                    <td
                      data-label={t(idioma, "col_servico")}
                      className={`${celula} col-span-2 small:col-auto`}
                    >
                      {s.servico === "Recarga de extintor"
                        ? t(idioma, "recarga")
                        : t(idioma, "preventiva")}
                    </td>
                    <td data-label={t(idioma, "col_extintor")} className={celula}>
                      {s.quilos} Kg
                    </td>
                    <td data-label={t(idioma, "col_estado")} className={celula}>
                      <Estado valor={s.estado} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}