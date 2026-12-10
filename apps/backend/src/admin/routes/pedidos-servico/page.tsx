import { defineRouteConfig } from "@medusajs/admin-sdk"
import { ChatBubbleLeftRight } from "@medusajs/icons"
import { Badge, Container, Heading, Table, Text } from "@medusajs/ui"
import { useCallback, useEffect, useRef, useState } from "react"

type Idioma = "pt" | "en" | "zh" | "pt-zh"

type Pedido = {
  id: string
  tipo: "recarga" | "preventiva_corretiva"
  quilos: number
  tipo_extintor: string
  estado_extintor: string | null
  componentes: string | null
  nome_cliente: string
  telefone: string
  estado: string
  created_at: string
}

type Texto = { pt: string; en: string; zh: string }

const D = {
  titulo: { pt: "Pedidos de Serviço", en: "Service Requests", zh: "服务申请" },
  descricao: {
    pt: "Recargas, manutenção preventiva e corretiva pedidas pelos clientes.",
    en: "Refills, preventive and corrective maintenance requested by customers.",
    zh: "客户提交的充装、预防性与纠正性维护申请。",
  },
  carregando: { pt: "A carregar...", en: "Loading...", zh: "加载中..." },
  atualizar: { pt: "Atualizar", en: "Refresh", zh: "刷新" },
  pesquisar: {
    pt: "Pesquisar cliente, telefone ou referência...",
    en: "Search customer, phone or reference...",
    zh: "搜索客户、电话或编号...",
  },
  filtrarEstado: { pt: "Todos os estados", en: "All statuses", zh: "所有状态" },
  semCorrespondencia: {
    pt: "Não foram encontrados pedidos com estes filtros.",
    en: "No requests match these filters.",
    zh: "没有符合筛选条件的申请。",
  },
  aAtualizar: { pt: "A atualizar...", en: "Updating...", zh: "正在更新..." },
  tentarNovamente: {
    pt: "Tentar novamente",
    en: "Try again",
    zh: "重试",
  },
  pendentes: { pt: "Por tratar", en: "Open", zh: "待处理" },
  total: { pt: "Total de pedidos", en: "Total requests", zh: "申请总数" },
  concluidos: { pt: "Concluídos", en: "Completed", zh: "已完成" },
  vazio: { pt: "Ainda não há pedidos.", en: "No requests yet.", zh: "暂无申请。" },
  erro: {
    pt: "Não foi possível carregar os pedidos.",
    en: "Could not load the requests.",
    zh: "无法加载申请。",
  },
  ref: { pt: "Ref.", en: "Ref.", zh: "编号" },
  data: { pt: "Data", en: "Date", zh: "日期" },
  servico: { pt: "Serviço", en: "Service", zh: "服务" },
  extintor: { pt: "Extintor", en: "Extinguisher", zh: "灭火器" },
  detalhes: { pt: "Detalhes", en: "Details", zh: "详情" },
  cliente: { pt: "Cliente", en: "Customer", zh: "客户" },
  telefone: { pt: "Telefone", en: "Phone", zh: "电话" },
  estado: { pt: "Estado", en: "Status", zh: "状态" },
  recarga: { pt: "Recarga", en: "Refill", zh: "充装" },
  preventiva: {
    pt: "Preventiva e Corretiva",
    en: "Preventive and corrective",
    zh: "预防性与纠正性维护",
  },
  condicao: { pt: "Estado", en: "Condition", zh: "状态" },
  substituir: { pt: "Substituir", en: "Replace", zh: "更换" },
  idioma: { pt: "Idioma", en: "Language", zh: "语言" },
} satisfies Record<string, Texto>

const ESTADOS: Record<string, Texto> = {
  recebido: { pt: "Recebido", en: "Received", zh: "已接收" },
  em_analise: { pt: "Em análise", en: "Under review", zh: "审核中" },
  confirmado: { pt: "Confirmado", en: "Confirmed", zh: "已确认" },
  em_andamento: { pt: "Em andamento", en: "In progress", zh: "进行中" },
  concluido: { pt: "Concluído", en: "Completed", zh: "已完成" },
  cancelado: { pt: "Cancelado", en: "Cancelled", zh: "已取消" },
}

const OPCOES_IDIOMA: { codigo: Idioma; rotulo: string }[] = [
  { codigo: "pt", rotulo: "Português" },
  { codigo: "en", rotulo: "English" },
  { codigo: "zh", rotulo: "中文" },
  { codigo: "pt-zh", rotulo: "Português + 中文" },
]

const juntar = (i: Idioma, e: Texto) =>
  i === "pt-zh" ? `${e.pt} / ${e.zh}` : e[i]

const corDoEstado = (estado: string) => {
  switch (estado) {
    case "recebido":
      return "blue"
    case "em_analise":
      return "orange"
    case "confirmado":
    case "em_andamento":
      return "purple"
    case "concluido":
      return "green"
    case "cancelado":
      return "red"
    default:
      return "grey"
  }
}

const CHAVE_IDIOMA = "smbb_idioma_admin"
const ESTADOS_VALIDOS = Object.keys(ESTADOS)

const lerIdioma = (): Idioma => {
  try {
    const v = localStorage.getItem(CHAVE_IDIOMA)
    if (v === "pt" || v === "en" || v === "zh" || v === "pt-zh") return v
  } catch {
    // sem acesso ao armazenamento do navegador
  }
  return "pt"
}

const PedidosServicoPage = () => {
  const [idioma, setIdioma] = useState<Idioma>("pt")
  const [pedidos, setPedidos] = useState<Pedido[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)
  const [pedidoAtualizado, setPedidoAtualizado] = useState<string | null>(null)
  const [pesquisa, setPesquisa] = useState("")
  const [filtroEstado, setFiltroEstado] = useState("")
  const requisicaoAtiva = useRef(false)

  const tr = (k: keyof typeof D) => juntar(idioma, D[k])
  const estadoTexto = (valor: string) =>
    ESTADOS[valor] ? juntar(idioma, ESTADOS[valor]) : valor

  useEffect(() => {
    setIdioma(lerIdioma())
  }, [])

  function mudarIdioma(novo: Idioma) {
    setIdioma(novo)
    try {
      localStorage.setItem(CHAVE_IDIOMA, novo)
    } catch {
      // ignora
    }
  }

  const carregar = useCallback(async (mostrarCarregamento = false) => {
    if (requisicaoAtiva.current) return
    requisicaoAtiva.current = true
    if (mostrarCarregamento) setCarregando(true)

    try {
      const res = await fetch("/admin/service-requests", {
        credentials: "include",
      })
      if (!res.ok) {
        throw new Error(`Pedido de serviço: ${res.status} ${res.statusText}`)
      }
      const data: unknown = await res.json()
      if (
        typeof data !== "object" ||
        data === null ||
        !("service_requests" in data) ||
        !Array.isArray(data.service_requests)
      ) {
        throw new Error("Resposta inválida ao carregar pedidos de serviço")
      }
      setPedidos(data.service_requests)
      setErro(false)
    } catch {
      setErro(true)
    } finally {
      setCarregando(false)
      requisicaoAtiva.current = false
    }
  }, [])

  useEffect(() => {
    carregar(true)
    const timer = setInterval(() => carregar(), 30000)
    return () => clearInterval(timer)
  }, [carregar])

  async function mudarEstado(id: string, estado: string) {
    setPedidoAtualizado(id)
    setErro(false)
    try {
      const response = await fetch(`/admin/service-requests/${id}`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ estado }),
      })
      if (!response.ok) {
        throw new Error(`Atualização do pedido: ${response.status}`)
      }
      await carregar()
    } catch {
      setErro(true)
    } finally {
      setPedidoAtualizado(null)
    }
  }

  const pendentes = pedidos.filter(
    (pedido) => pedido.estado === "recebido" || pedido.estado === "em_analise"
  ).length
  const concluidos = pedidos.filter(
    (pedido) => pedido.estado === "concluido"
  ).length
  const pedidosFiltrados = pedidos.filter((pedido) => {
    const termo = pesquisa.trim().toLocaleLowerCase()
    const correspondePesquisa =
      !termo ||
      [
        pedido.id,
        pedido.nome_cliente,
        pedido.telefone,
        pedido.tipo,
        pedido.tipo_extintor,
      ].some((valor) => valor.toLocaleLowerCase().includes(termo))

    return (
      correspondePesquisa &&
      (!filtroEstado || pedido.estado === filtroEstado)
    )
  })

  return (
    <div className="space-y-6 p-4 md:p-8">
      <header className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-ui-border-base bg-ui-bg-base p-5 shadow-sm md:flex-row md:items-center md:p-7">
        <div>
          <Text
            size="small"
            className="font-medium uppercase tracking-wide text-ui-fg-interactive"
          >
            SMBB · Operações
          </Text>
          <Heading level="h1" className="mt-1">
            {tr("titulo")}
          </Heading>
          <Text size="small" className="mt-1 text-ui-fg-subtle">
            {tr("descricao")}
          </Text>
        </div>
        <div className="flex w-full items-center gap-3 md:w-auto">
          <select
            aria-label={tr("idioma")}
            value={idioma}
            onChange={(e) => mudarIdioma(e.target.value as Idioma)}
            className="min-h-10 rounded-lg border border-ui-border-base bg-ui-bg-field px-3 text-sm"
          >
            {OPCOES_IDIOMA.map((o) => (
              <option key={o.codigo} value={o.codigo}>
                {o.rotulo}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => carregar(true)}
            disabled={carregando}
            className="min-h-10 rounded-lg bg-ui-button-inverted px-4 text-sm font-medium text-ui-fg-on-color transition-colors hover:bg-ui-button-inverted-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {carregando ? tr("aAtualizar") : tr("atualizar")}
          </button>
        </div>
      </header>

      {erro && (
        <div
          className="rounded-xl border border-ui-border-error bg-ui-bg-field p-4"
          role="alert"
        >
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Text className="text-ui-fg-error">{tr("erro")}</Text>
            <button
              type="button"
              onClick={() => carregar(true)}
              className="text-sm font-medium text-ui-fg-interactive underline underline-offset-2"
            >
              {tr("tentarNovamente")}
            </button>
          </div>
        </div>
      )}

      <section className="grid gap-4 sm:grid-cols-3" aria-label={tr("titulo")}>
        {[
          { label: tr("total"), value: pedidos.length },
          { label: tr("pendentes"), value: pendentes },
          { label: tr("concluidos"), value: concluidos },
        ].map((resumo) => (
          <Container key={resumo.label} className="p-5">
            <Text size="small" className="text-ui-fg-subtle">
              {resumo.label}
            </Text>
            <Heading level="h2" className="mt-2">
              {carregando ? "—" : resumo.value}
            </Heading>
          </Container>
        ))}
      </section>

      <Container className="overflow-hidden p-0">
        <div className="flex flex-col gap-3 border-b border-ui-border-base p-4 sm:flex-row sm:items-center">
          <input
            type="search"
            value={pesquisa}
            onChange={(e) => setPesquisa(e.target.value)}
            placeholder={tr("pesquisar")}
            aria-label={tr("pesquisar")}
            className="min-h-10 min-w-0 flex-1 rounded-lg border border-ui-border-base bg-ui-bg-field px-3 text-sm outline-none focus:border-ui-border-interactive"
          />
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            aria-label={tr("estado")}
            className="min-h-10 rounded-lg border border-ui-border-base bg-ui-bg-field px-3 text-sm"
          >
            <option value="">{tr("filtrarEstado")}</option>
            {ESTADOS_VALIDOS.map((valor) => (
              <option key={valor} value={valor}>
                {estadoTexto(valor)}
              </option>
            ))}
          </select>
        </div>
        {carregando ? (
          <div className="p-8" role="status" aria-live="polite">
            <Text>{tr("carregando")}</Text>
          </div>
        ) : pedidosFiltrados.length === 0 ? (
          <div className="p-8" role="status">
            <Text>
              {pedidos.length === 0 ? tr("vazio") : tr("semCorrespondencia")}
            </Text>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <Table.Header>
                <Table.Row>
                  <Table.HeaderCell>{tr("ref")}</Table.HeaderCell>
                  <Table.HeaderCell>{tr("data")}</Table.HeaderCell>
                  <Table.HeaderCell>{tr("servico")}</Table.HeaderCell>
                  <Table.HeaderCell>{tr("extintor")}</Table.HeaderCell>
                  <Table.HeaderCell>{tr("detalhes")}</Table.HeaderCell>
                  <Table.HeaderCell>{tr("cliente")}</Table.HeaderCell>
                  <Table.HeaderCell>{tr("telefone")}</Table.HeaderCell>
                  <Table.HeaderCell>{tr("estado")}</Table.HeaderCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {pedidosFiltrados.map((p) => (
                  <Table.Row key={p.id}>
                    <Table.Cell className="font-medium">
                      {p.id.slice(-8).toUpperCase()}
                    </Table.Cell>
                    <Table.Cell>
                      {new Date(p.created_at).toLocaleString(
                        idioma === "en"
                          ? "en-GB"
                          : idioma === "zh"
                            ? "zh-CN"
                            : "pt-PT"
                      )}
                    </Table.Cell>
                    <Table.Cell>
                      {p.tipo === "recarga" ? tr("recarga") : tr("preventiva")}
                    </Table.Cell>
                    <Table.Cell>
                      {p.quilos} Kg • {p.tipo_extintor}
                    </Table.Cell>
                    <Table.Cell className="max-w-64 whitespace-normal">
                      {p.tipo === "preventiva_corretiva"
                        ? `${tr("condicao")}: ${p.estado_extintor ?? "-"} | ${tr(
                            "substituir"
                          )}: ${p.componentes ?? "-"}`
                        : "-"}
                    </Table.Cell>
                    <Table.Cell>{p.nome_cliente}</Table.Cell>
                    <Table.Cell>{p.telefone}</Table.Cell>
                    <Table.Cell>
                      <div className="flex min-w-36 flex-col gap-y-2">
                        <Badge color={corDoEstado(p.estado)}>
                          {estadoTexto(p.estado)}
                        </Badge>
                        <select
                          value={p.estado}
                          disabled={pedidoAtualizado === p.id}
                          onChange={(e) => mudarEstado(p.id, e.target.value)}
                          aria-label={`${tr("estado")} ${p.id.slice(-8).toUpperCase()}`}
                          className="min-h-10 rounded-lg border border-ui-border-base bg-ui-bg-field px-2 text-sm disabled:opacity-60"
                        >
                          {ESTADOS_VALIDOS.map((valor) => (
                            <option key={valor} value={valor}>
                              {estadoTexto(valor)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          </div>
        )}
      </Container>
    </div>
  )
}

export const config = defineRouteConfig({
  label: "Pedidos de Serviço",
  icon: ChatBubbleLeftRight,
})

export default PedidosServicoPage