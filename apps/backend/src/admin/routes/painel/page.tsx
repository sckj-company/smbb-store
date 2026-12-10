import { defineRouteConfig } from "@medusajs/admin-sdk"
import {
  ArrowPath,
  ArrowRightMini,
  ChartBar,
  ChatBubbleLeftRight,
  CheckCircle,
  CubeSolid,
  ExclamationCircle,
  ShoppingBag,
  SquaresPlus,
  TruckFast,
} from "@medusajs/icons"
import {
  Badge,
  Button,
  Container,
  Heading,
  Skeleton,
  Text,
} from "@medusajs/ui"
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react"
import { Link } from "react-router-dom"
import {
  carregarEncomendas,
  carregarPedidosServico,
  carregarStockBaixo,
  corDoEstado,
  encomendaPorSatisfazer,
  ESTADOS,
  ESTADOS_ABERTOS,
  ESTADOS_EM_CURSO,
  LIMITE_STOCK_BAIXO,
  type ArtigoStockBaixo,
  type Encomenda,
  type PedidoServico,
} from "../../lib/dados"
import {
  formatarDataHora,
  formatarMoeda,
  juntarTexto,
  localeDoIdioma,
  OPCOES_IDIOMA,
  type Idioma,
  type Texto,
  useIdiomaAdmin,
} from "../../lib/i18n"

const D = {
  etiqueta: {
    pt: "SMBB · Visão geral",
    en: "SMBB · Overview",
    zh: "SMBB · 概览",
  },
  titulo: { pt: "Painel", en: "Dashboard", zh: "仪表板" },
  descricao: {
    pt: "Resumo operacional da loja: encomendas, stock e pedidos de serviço.",
    en: "Store operations summary: orders, stock and service requests.",
    zh: "商店运营概览：订单、库存与服务申请。",
  },
  atualizar: { pt: "Atualizar", en: "Refresh", zh: "刷新" },
  aAtualizar: { pt: "A atualizar...", en: "Updating...", zh: "正在更新..." },
  ultimaAtualizacao: { pt: "Atualizado às", en: "Updated at", zh: "更新于" },
  erro: {
    pt: "Não foi possível carregar o painel.",
    en: "Could not load the dashboard.",
    zh: "无法加载仪表板。",
  },
  tentarNovamente: { pt: "Tentar novamente", en: "Try again", zh: "重试" },
  servicosPorTratar: {
    pt: "Serviços por tratar",
    en: "Open service requests",
    zh: "待处理服务申请",
  },
  servicosPorTratarHint: {
    pt: "Recebidos ou em análise",
    en: "Received or under review",
    zh: "已接收或审核中",
  },
  servicosEmCurso: {
    pt: "Serviços em curso",
    en: "Services in progress",
    zh: "进行中的服务",
  },
  servicosEmCursoHint: {
    pt: "Confirmados ou em andamento",
    en: "Confirmed or in progress",
    zh: "已确认或进行中",
  },
  stockBaixo: {
    pt: "Artigos com stock baixo",
    en: "Low-stock items",
    zh: "库存偏低商品",
  },
  stockBaixoHint: {
    pt: `${LIMITE_STOCK_BAIXO} unidades ou menos`,
    en: `${LIMITE_STOCK_BAIXO} units or fewer`,
    zh: `${LIMITE_STOCK_BAIXO} 件或以下`,
  },
  encomendasPorSatisfazer: {
    pt: "Encomendas por satisfazer",
    en: "Orders to fulfill",
    zh: "待履约订单",
  },
  encomendasPorSatisfazerHint: {
    pt: "Aguardam envio ou entrega",
    en: "Awaiting shipment or delivery",
    zh: "等待发货或配送",
  },
  atalhos: { pt: "Atalhos", en: "Shortcuts", zh: "快捷入口" },
  encomendas: { pt: "Encomendas", en: "Orders", zh: "订单" },
  produtos: { pt: "Produtos", en: "Products", zh: "商品" },
  inventario: { pt: "Inventário", en: "Inventory", zh: "库存" },
  pedidosServico: {
    pt: "Pedidos de Serviço",
    en: "Service Requests",
    zh: "服务申请",
  },
  recentesServico: {
    pt: "Pedidos de serviço recentes",
    en: "Recent service requests",
    zh: "最近的服务申请",
  },
  recentesServicoHint: {
    pt: "Últimos pedidos recebidos dos clientes",
    en: "Latest requests received from customers",
    zh: "客户最近提交的申请",
  },
  stockCritico: {
    pt: "Stock a vigiar",
    en: "Stock to watch",
    zh: "需关注的库存",
  },
  stockCriticoHint: {
    pt: "Artigos que podem esgotar",
    en: "Items that may run out",
    zh: "可能缺货的商品",
  },
  recentesEncomendas: {
    pt: "Encomendas recentes",
    en: "Recent orders",
    zh: "最近的订单",
  },
  recentesEncomendasHint: {
    pt: "Últimas compras na loja",
    en: "Latest store purchases",
    zh: "商店最近的购买",
  },
  verTudo: { pt: "Ver tudo", en: "View all", zh: "查看全部" },
  verInventario: {
    pt: "Ver inventário",
    en: "View inventory",
    zh: "查看库存",
  },
  semServicos: {
    pt: "Ainda não há pedidos de serviço.",
    en: "No service requests yet.",
    zh: "暂无服务申请。",
  },
  semStockBaixo: {
    pt: "Todos os artigos têm stock suficiente.",
    en: "All items have enough stock.",
    zh: "所有商品库存充足。",
  },
  semEncomendas: {
    pt: "Ainda não há encomendas.",
    en: "No orders yet.",
    zh: "暂无订单。",
  },
  stockEmDia: { pt: "Stock em dia", en: "Stock healthy", zh: "库存正常" },
  porSatisfazer: {
    pt: "Por satisfazer",
    en: "To fulfill",
    zh: "待履约",
  },
  satisfeita: { pt: "Satisfeita", en: "Fulfilled", zh: "已履约" },
  unidades: { pt: "un.", en: "units", zh: "件" },
  semSku: { pt: "Sem SKU", en: "No SKU", zh: "无 SKU" },
  semEmail: { pt: "Sem email", en: "No email", zh: "无邮箱" },
} satisfies Record<string, Texto>

const Indicador = ({
  to,
  icon,
  label,
  hint,
  value,
  alerta,
  carregando,
}: {
  to: string
  icon: ReactNode
  label: string
  hint: string
  value: number
  alerta?: boolean
  carregando: boolean
}) => (
  <Link
    to={to}
    className="group flex flex-col gap-3 rounded-xl border border-ui-border-base bg-ui-bg-base p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-ui-border-strong hover:shadow-md"
  >
    <div className="flex items-start justify-between gap-3">
      <span
        className={`rounded-lg p-2 ${
          alerta
            ? "bg-ui-bg-highlight text-ui-fg-error"
            : "bg-ui-bg-highlight text-ui-fg-interactive"
        }`}
      >
        {icon}
      </span>
      <ArrowRightMini className="opacity-0 transition-opacity group-hover:opacity-100" />
    </div>
    {carregando ? (
      <Skeleton className="h-8 w-14" />
    ) : (
      <span className="text-3xl font-semibold leading-none tracking-tight">
        {value}
      </span>
    )}
    <div>
      <Text size="small" weight="plus">
        {label}
      </Text>
      <Text size="xsmall" className="text-ui-fg-subtle">
        {hint}
      </Text>
    </div>
  </Link>
)

const Cabecalho = ({
  titulo,
  descricao,
  to,
  rotulo,
}: {
  titulo: string
  descricao: string
  to: string
  rotulo: string
}) => (
  <div className="flex flex-col gap-2 border-b border-ui-border-base px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <Heading level="h3">{titulo}</Heading>
      <Text size="xsmall" className="text-ui-fg-subtle">
        {descricao}
      </Text>
    </div>
    <Link
      to={to}
      className="inline-flex items-center gap-1 text-sm font-medium text-ui-fg-interactive hover:underline"
    >
      {rotulo}
      <ArrowRightMini />
    </Link>
  </div>
)

const Vazio = ({ icon, texto }: { icon: ReactNode; texto: string }) => (
  <div className="flex flex-col items-center gap-2 px-5 py-10 text-center">
    <span className="rounded-full bg-ui-bg-subtle p-3 text-ui-fg-muted">
      {icon}
    </span>
    <Text size="small" className="text-ui-fg-subtle">
      {texto}
    </Text>
  </div>
)

const LinhasSkeleton = () => (
  <div className="flex flex-col gap-3 p-5">
    {Array.from({ length: 4 }).map((_, indice) => (
      <Skeleton key={indice} className="h-9 w-full" />
    ))}
  </div>
)

const PainelPage = () => {
  const { idioma, mudarIdioma } = useIdiomaAdmin()
  const [pedidos, setPedidos] = useState<PedidoServico[]>([])
  const [encomendas, setEncomendas] = useState<Encomenda[]>([])
  const [stock, setStock] = useState<ArtigoStockBaixo[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)
  const [atualizadoEm, setAtualizadoEm] = useState<Date | null>(null)
  const requisicaoAtiva = useRef(false)

  const tr = (chave: keyof typeof D) => juntarTexto(idioma, D[chave])
  const estadoTexto = (valor: string) =>
    ESTADOS[valor] ? juntarTexto(idioma, ESTADOS[valor]) : valor

  const carregar = useCallback(async (mostrarCarregamento = false) => {
    if (requisicaoAtiva.current) return
    requisicaoAtiva.current = true
    if (mostrarCarregamento) setCarregando(true)

    try {
      const [novosPedidos, novasEncomendas, novoStock] = await Promise.all([
        carregarPedidosServico(),
        carregarEncomendas(100),
        carregarStockBaixo(),
      ])
      setPedidos(novosPedidos)
      setEncomendas(novasEncomendas)
      setStock(novoStock)
      setErro(false)
      setAtualizadoEm(new Date())
    } catch {
      setErro(true)
    } finally {
      setCarregando(false)
      requisicaoAtiva.current = false
    }
  }, [])

  useEffect(() => {
    carregar(true)
    const intervalo = setInterval(() => carregar(), 60000)
    return () => clearInterval(intervalo)
  }, [carregar])

  const carregandoInicial = carregando && atualizadoEm === null
  const servicosPorTratar = pedidos.filter((pedido) =>
    ESTADOS_ABERTOS.includes(pedido.estado)
  ).length
  const servicosEmCurso = pedidos.filter((pedido) =>
    ESTADOS_EM_CURSO.includes(pedido.estado)
  ).length
  const encomendasPorSatisfazer = encomendas.filter(
    encomendaPorSatisfazer
  ).length

  return (
    <div className="flex flex-col gap-6 p-4 md:p-8">
      <header className="flex flex-col gap-4 rounded-2xl border border-ui-border-base bg-ui-bg-base p-5 shadow-sm md:flex-row md:items-center md:justify-between md:p-7">
        <div>
          <Text
            size="small"
            className="font-medium uppercase tracking-wide text-ui-fg-interactive"
          >
            {tr("etiqueta")}
          </Text>
          <Heading level="h1" className="mt-1">
            {tr("titulo")}
          </Heading>
          <Text size="small" className="mt-1 text-ui-fg-subtle">
            {tr("descricao")}
          </Text>
          {atualizadoEm && (
            <Text size="xsmall" className="mt-1 text-ui-fg-muted">
              {tr("ultimaAtualizacao")}{" "}
              {atualizadoEm.toLocaleTimeString(localeDoIdioma(idioma), {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Text>
          )}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <select
            aria-label={tr("titulo")}
            value={idioma}
            onChange={(evento) =>
              mudarIdioma(evento.target.value as Idioma)
            }
            className="min-h-10 rounded-lg border border-ui-border-base bg-ui-bg-field px-3 text-sm"
          >
            {OPCOES_IDIOMA.map((opcao) => (
              <option key={opcao.codigo} value={opcao.codigo}>
                {opcao.rotulo}
              </option>
            ))}
          </select>
          <Button
            variant="secondary"
            onClick={() => carregar(true)}
            disabled={carregando}
          >
            <ArrowPath className={carregando ? "animate-spin" : undefined} />
            {carregando ? tr("aAtualizar") : tr("atualizar")}
          </Button>
        </div>
      </header>

      {erro && (
        <div
          className="rounded-xl border border-ui-border-error bg-ui-bg-field p-4"
          role="alert"
        >
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Text className="text-ui-fg-error">{tr("erro")}</Text>
            <Button
              variant="secondary"
              size="small"
              onClick={() => carregar(true)}
            >
              {tr("tentarNovamente")}
            </Button>
          </div>
        </div>
      )}

      <section
        aria-label={tr("titulo")}
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <Indicador
          to="/app/pedidos-servico"
          icon={<ChatBubbleLeftRight />}
          label={tr("servicosPorTratar")}
          hint={tr("servicosPorTratarHint")}
          value={servicosPorTratar}
          alerta={servicosPorTratar > 0}
          carregando={carregandoInicial}
        />
        <Indicador
          to="/app/pedidos-servico"
          icon={<ChartBar />}
          label={tr("servicosEmCurso")}
          hint={tr("servicosEmCursoHint")}
          value={servicosEmCurso}
          carregando={carregandoInicial}
        />
        <Indicador
          to="/app/inventory"
          icon={<CubeSolid />}
          label={tr("stockBaixo")}
          hint={tr("stockBaixoHint")}
          value={stock.length}
          alerta={stock.length > 0}
          carregando={carregandoInicial}
        />
        <Indicador
          to="/app/orders"
          icon={<TruckFast />}
          label={tr("encomendasPorSatisfazer")}
          hint={tr("encomendasPorSatisfazerHint")}
          value={encomendasPorSatisfazer}
          alerta={encomendasPorSatisfazer > 0}
          carregando={carregandoInicial}
        />
      </section>

      <Container className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Text size="small" weight="plus" className="text-ui-fg-subtle">
            {tr("atalhos")}
          </Text>
          <div className="grid gap-2 sm:grid-cols-4">
            <Button asChild variant="secondary" size="small">
              <Link to="/app/orders">
                <ShoppingBag />
                {tr("encomendas")}
              </Link>
            </Button>
            <Button asChild variant="secondary" size="small">
              <Link to="/app/products">
                <CubeSolid />
                {tr("produtos")}
              </Link>
            </Button>
            <Button asChild variant="secondary" size="small">
              <Link to="/app/inventory">
                <ChartBar />
                {tr("inventario")}
              </Link>
            </Button>
            <Button asChild variant="secondary" size="small">
              <Link to="/app/pedidos-servico">
                <ChatBubbleLeftRight />
                {tr("pedidosServico")}
              </Link>
            </Button>
          </div>
        </div>
      </Container>

      <div className="grid gap-4 xl:grid-cols-2">
        <Container className="overflow-hidden p-0">
          <Cabecalho
            titulo={tr("recentesServico")}
            descricao={tr("recentesServicoHint")}
            to="/app/pedidos-servico"
            rotulo={tr("verTudo")}
          />
          {carregandoInicial ? (
            <LinhasSkeleton />
          ) : pedidos.length === 0 ? (
            <Vazio
              icon={<ChatBubbleLeftRight />}
              texto={tr("semServicos")}
            />
          ) : (
            <ul className="divide-y divide-ui-border-base">
              {pedidos.slice(0, 5).map((pedido) => (
                <li key={pedido.id}>
                  <Link
                    to="/app/pedidos-servico"
                    className="flex items-center justify-between gap-3 px-5 py-3 transition-colors hover:bg-ui-bg-base-hover"
                  >
                    <div className="min-w-0">
                      <Text size="small" weight="plus" className="truncate">
                        {pedido.nome_cliente}
                      </Text>
                      <Text size="xsmall" className="text-ui-fg-subtle">
                        {pedido.id.slice(-8).toUpperCase()} ·{" "}
                        {formatarDataHora(pedido.created_at, idioma)}
                      </Text>
                    </div>
                    <Badge color={corDoEstado(pedido.estado)}>
                      {estadoTexto(pedido.estado)}
                    </Badge>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Container>

        <Container className="overflow-hidden p-0">
          <div className="flex flex-col gap-2 border-b border-ui-border-base px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Heading level="h3">{tr("stockCritico")}</Heading>
              <Text size="xsmall" className="text-ui-fg-subtle">
                {tr("stockCriticoHint")}
              </Text>
            </div>
            <Link
              to="/app/inventory"
              className="inline-flex items-center gap-1 text-sm font-medium text-ui-fg-interactive hover:underline"
            >
              {tr("verInventario")}
              <ArrowRightMini />
            </Link>
          </div>
          {carregandoInicial ? (
            <LinhasSkeleton />
          ) : stock.length === 0 ? (
            <div className="flex items-center justify-center gap-2 px-5 py-10 text-center">
              <CheckCircle className="text-ui-fg-muted" />
              <Text size="small" className="text-ui-fg-subtle">
                {tr("healthyLabel")}
              </Text>
            </div>
          ) : (
            <ul className="divide-y divide-ui-border-base">
              {stock.slice(0, 5).map((artigo) => (
                <li key={artigo.id}>
                  <Link
                    to="/app/inventory"
                    className="flex items-center justify-between gap-3 px-5 py-3 transition-colors hover:bg-ui-bg-base-hover"
                  >
                    <div className="min-w-0">
                      <Text size="small" weight="plus" className="truncate">
                        {artigo.title ?? artigo.sku ?? artigo.id}
                      </Text>
                      <Text size="xsmall" className="text-ui-fg-subtle">
                        {artigo.sku ?? tr("semSku")}
                      </Text>
                    </div>
                    <Badge
                      color={artigo.disponivel <= 0 ? "red" : "orange"}
                    >
                      {artigo.disponivel} {tr("unidades")}
                    </Badge>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </div>

      <Container className="overflow-hidden p-0">
        <Cabecalho
          titulo={tr("recentesEncomendas")}
          descricao={tr("recentesEncomendasHint")}
          to="/app/orders"
          rotulo={tr("verTudo")}
        />
        {carregandoInicial ? (
          <LinhasSkeleton />
        ) : encomendas.length === 0 ? (
          <Vazio icon={<ShoppingBag />} texto={tr("semEncomendas")} />
        ) : (
          <div className="overflow-x-auto">
            <ul className="divide-y divide-ui-border-base">
              {encomendas.slice(0, 6).map((encomenda) => {
                const satisfeita = !encomendaPorSatisfazer(encomenda)
                return (
                  <li key={encomenda.id}>
                    <Link
                      to={`/app/orders/${encomenda.id}`}
                      className="flex items-center justify-between gap-3 px-5 py-3 transition-colors hover:bg-ui-bg-base-hover"
                    >
                      <div className="min-w-0">
                        <Text size="small" weight="plus">
                          #{encomenda.display_id}
                        </Text>
                        <Text size="xsmall" className="text-ui-fg-subtle">
                          {encomenda.email ?? tr("semEmail")} ·{" "}
                          {formatarDataHora(encomenda.created_at, idioma)}
                        </Text>
                      </div>
                      <div className="flex items-center gap-3">
                        <Text size="small" weight="plus">
                          {formatarMoeda(
                            encomenda.total,
                            encomenda.currency_code,
                            idioma
                          )}
                        </Text>
                        <Badge color={satisfeita ? "green" : "orange"}>
                          {satisfeita
                            ? tr("satisfeita")
                            : tr("porSatisfazer")}
                        </Badge>
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </Container>
    </div>
  )
}

export const config = defineRouteConfig({
  label: "Painel",
  icon: SquaresPlus,
  rank: -10,
})

export default PainelPage
