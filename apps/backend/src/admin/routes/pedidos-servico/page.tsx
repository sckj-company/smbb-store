import { defineRouteConfig } from "@medusajs/admin-sdk"
import { ChatBubbleLeftRight } from "@medusajs/icons"
import { Badge, Container, Heading, Table, Text } from "@medusajs/ui"
import { useCallback, useEffect, useState } from "react"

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

  const carregar = useCallback(async () => {
    try {
      const res = await fetch("/admin/service-requests", {
        credentials: "include",
      })
      if (!res.ok) throw new Error("falhou")
      const data = await res.json()
      setPedidos(data.service_requests)
      setErro(false)
    } catch {
      setErro(true)
    } finally {
      setCarregando(false)
    }
  }, [])

  useEffect(() => {
    carregar()
    const timer = setInterval(carregar, 30000)
    return () => clearInterval(timer)
  }, [carregar])

  async function mudarEstado(id: string, estado: string) {
    await fetch(`/admin/service-requests/${id}`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ estado }),
    })
    carregar()
  }

  return (
    <Container className="divide-y p-0">
      <div className="px-6 py-4 flex items-start justify-between gap-4">
        <div>
          <Heading level="h1">{tr("titulo")}</Heading>
          <Text size="small" className="text-ui-fg-subtle">
            {tr("descricao")}
          </Text>
        </div>
        <select
          aria-label={tr("idioma")}
          value={idioma}
          onChange={(e) => mudarIdioma(e.target.value as Idioma)}
          className="border rounded px-2 py-1 text-sm bg-ui-bg-field"
        >
          {OPCOES_IDIOMA.map((o) => (
            <option key={o.codigo} value={o.codigo}>
              {o.rotulo}
            </option>
          ))}
        </select>
      </div>

      {erro && (
        <div className="px-6 py-4">
          <Text className="text-ui-fg-error">{tr("erro")}</Text>
        </div>
      )}

      {carregando ? (
        <div className="px-6 py-4">
          <Text>{tr("carregando")}</Text>
        </div>
      ) : pedidos.length === 0 ? (
        <div className="px-6 py-4">
          <Text>{tr("vazio")}</Text>
        </div>
      ) : (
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
            {pedidos.map((p) => (
              <Table.Row key={p.id}>
                <Table.Cell>{p.id.slice(-8).toUpperCase()}</Table.Cell>
                <Table.Cell>
                  {new Date(p.created_at).toLocaleString(
                    idioma === "en" ? "en-GB" : idioma === "zh" ? "zh-CN" : "pt-PT"
                  )}
                </Table.Cell>
                <Table.Cell>
                  {p.tipo === "recarga" ? tr("recarga") : tr("preventiva")}
                </Table.Cell>
                <Table.Cell>
                  {p.quilos} Kg • {p.tipo_extintor}
                </Table.Cell>
                <Table.Cell>
                  {p.tipo === "preventiva_corretiva"
                    ? `${tr("condicao")}: ${p.estado_extintor ?? "-"} | ${tr(
                        "substituir"
                      )}: ${p.componentes ?? "-"}`
                    : "-"}
                </Table.Cell>
                <Table.Cell>{p.nome_cliente}</Table.Cell>
                <Table.Cell>{p.telefone}</Table.Cell>
                <Table.Cell>
                  <div className="flex flex-col gap-y-2">
                    <Badge color={corDoEstado(p.estado)}>
                      {estadoTexto(p.estado)}
                    </Badge>
                    <select
                      value={p.estado}
                      onChange={(e) => mudarEstado(p.id, e.target.value)}
                      className="border rounded px-2 py-1 text-sm bg-ui-bg-field"
                    >
                      {Object.keys(ESTADOS).map((valor) => (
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
      )}
    </Container>
  )
}

export const config = defineRouteConfig({
  label: "Pedidos de Serviço",
  icon: ChatBubbleLeftRight,
})

export default PedidosServicoPage