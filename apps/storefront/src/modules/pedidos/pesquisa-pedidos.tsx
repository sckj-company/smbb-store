"use client"

import { useState } from "react"
import {
  FileText,
  PackageSearch,
  Phone,
  Search,
  ShoppingBag,
  Wrench,
} from "lucide-react"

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

const celula =
  "min-w-0 break-words py-2.5 pr-4 before:mr-2 before:font-medium before:text-grey-50 before:content-[attr(data-label)] small:before:content-none"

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
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${corDoEstado(
        valor
      )}`}
    >
      {tEstado(idioma, valor)}
    </span>
  )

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
      <form
        onSubmit={pesquisar}
        className="surface-card p-4 sm:p-5"
      >
        <label
          htmlFor="pedidos-telefone"
          className="mb-2 block text-xs font-semibold uppercase tracking-wide text-grey-50"
        >
          {t(idioma, "telefone")}
        </label>
        <div className="flex flex-col gap-3 xsmall:flex-row">
          <div className="relative flex-1">
            <Phone
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-grey-40"
              aria-hidden
            />
            <input
              id="pedidos-telefone"
              type="tel"
              required
              placeholder={t(idioma, "placeholder_telefone")}
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              className="field h-12 w-full pl-11"
            />
          </div>
          <button
            type="submit"
            disabled={pesquisando}
            className="btn-primary h-12 w-full shrink-0 xsmall:w-auto"
          >
            <Search size={16} />
            {pesquisando ? t(idioma, "a_pesquisar") : t(idioma, "pesquisar")}
          </button>
        </div>
      </form>

      {erro && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {erro}
        </p>
      )}

      {vazio && (
        <div className="surface-muted mt-6 flex flex-col items-center gap-3 px-6 py-14 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm">
            <PackageSearch size={26} aria-hidden />
          </span>
          <p className="max-w-sm text-sm text-grey-60">
            {t(idioma, "sem_resultados")}
          </p>
        </div>
      )}

      {resultado && resultado.compras.length > 0 && (
        <div className="surface-card mt-6 overflow-hidden">
          <div className="flex items-center gap-3 border-b border-grey-10 px-5 py-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-700">
              <ShoppingBag size={17} aria-hidden />
            </span>
            <h2 className="text-base font-semibold text-ink">
              {t(idioma, "compras")}
            </h2>
            <span className="ml-auto rounded-full bg-grey-10 px-2.5 py-1 text-xs font-semibold text-grey-60">
              {resultado.compras.length}
            </span>
          </div>

          <div className="overflow-x-auto px-5">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="hidden small:table-header-group">
                <tr className="border-b border-grey-20 text-xs uppercase tracking-wide text-grey-50">
                  <th className="py-2.5 pr-4 font-semibold">{t(idioma, "col_n")}</th>
                  <th className="py-2.5 pr-4 font-semibold">{t(idioma, "col_data")}</th>
                  <th className="py-2.5 pr-4 font-semibold">{t(idioma, "col_produtos")}</th>
                  <th className="py-2.5 pr-4 font-semibold">{t(idioma, "col_total")}</th>
                  <th className="py-2.5 pr-4 font-semibold">{t(idioma, "col_estado")}</th>
                  <th className="py-2.5 font-semibold">{t(idioma, "col_fatura")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-grey-10">
                {resultado.compras.map((c) => (
                  <tr
                    key={c.id}
                    className="grid grid-cols-2 gap-x-4 gap-y-1 py-3 small:table-row small:gap-0 small:py-3"
                  >
                    <td data-label={t(idioma, "col_n")} className={celula}>
                      <span className="font-semibold text-ink">#{c.numero}</span>
                    </td>
                    <td data-label={t(idioma, "col_data")} className={celula}>
                      {data(c.data)}
                    </td>
                    <td
                      data-label={t(idioma, "col_produtos")}
                      className={`${celula} col-span-2 text-grey-70 small:col-auto`}
                    >
                      {c.itens}
                    </td>
                    <td data-label={t(idioma, "col_total")} className={celula}>
                      <span className="font-semibold text-brand-700">
                        {dinheiro(c.total, c.moeda)}
                      </span>
                    </td>
                    <td data-label={t(idioma, "col_estado")} className={celula}>
                      <Estado valor={c.estado} />
                    </td>
                    <td
                      data-label={t(idioma, "col_fatura")}
                      className={`${celula} col-span-2 small:col-auto`}
                    >
                      <a
                        className="inline-flex items-center gap-1.5 rounded-full border border-grey-20 px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:border-brand-200 hover:bg-brand-50 focus-brand"
                        href={`/api/fatura?id=${encodeURIComponent(
                          c.id
                        )}&telefone=${encodeURIComponent(telefonePesquisado)}`}
                      >
                        <FileText size={14} aria-hidden />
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
        <div className="surface-card mt-6 overflow-hidden">
          <div className="flex items-center gap-3 border-b border-grey-10 px-5 py-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-700">
              <Wrench size={17} aria-hidden />
            </span>
            <h2 className="text-base font-semibold text-ink">
              {t(idioma, "servicos")}
            </h2>
            <span className="ml-auto rounded-full bg-grey-10 px-2.5 py-1 text-xs font-semibold text-grey-60">
              {resultado.servicos.length}
            </span>
          </div>

          <div className="overflow-x-auto px-5">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="hidden small:table-header-group">
                <tr className="border-b border-grey-20 text-xs uppercase tracking-wide text-grey-50">
                  <th className="py-2.5 pr-4 font-semibold">{t(idioma, "col_ref")}</th>
                  <th className="py-2.5 pr-4 font-semibold">{t(idioma, "col_data")}</th>
                  <th className="py-2.5 pr-4 font-semibold">{t(idioma, "col_servico")}</th>
                  <th className="py-2.5 pr-4 font-semibold">{t(idioma, "col_extintor")}</th>
                  <th className="py-2.5 font-semibold">{t(idioma, "col_estado")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-grey-10">
                {resultado.servicos.map((s) => (
                  <tr
                    key={s.ref}
                    className="grid grid-cols-2 gap-x-4 gap-y-1 py-3 small:table-row small:gap-0 small:py-3"
                  >
                    <td data-label={t(idioma, "col_ref")} className={celula}>
                      <span className="font-semibold text-ink">{s.ref}</span>
                    </td>
                    <td data-label={t(idioma, "col_data")} className={celula}>
                      {data(s.data)}
                    </td>
                    <td
                      data-label={t(idioma, "col_servico")}
                      className={`${celula} col-span-2 text-grey-70 small:col-auto`}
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
