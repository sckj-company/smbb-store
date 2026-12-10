export type Idioma = "pt" | "en" | "zh" | "pt-zh"

export const IDIOMAS: { codigo: Idioma; rotulo: string }[] = [
  { codigo: "pt", rotulo: "Português" },
  { codigo: "en", rotulo: "English" },
  { codigo: "zh", rotulo: "中文" },
  { codigo: "pt-zh", rotulo: "Português + 中文" },
]

export const IDIOMAS_VALIDOS: string[] = IDIOMAS.map((i) => i.codigo)

type Texto = { pt: string; en: string; zh: string }

const D = {
  // Menu
  inicio: { pt: "Início", en: "Home", zh: "首页" },
  servicos: { pt: "Serviços", en: "Services", zh: "服务" },
  pedidos: { pt: "Pedidos", en: "Orders", zh: "订单" },
  idioma: { pt: "Idioma", en: "Language", zh: "语言" },
  carrinho: { pt: "Carrinho", en: "Cart", zh: "购物车" },
  conta: { pt: "Conta", en: "Account", zh: "账户" },
  perfil: { pt: "Perfil", en: "Profile", zh: "个人资料" },
  moradas: { pt: "Moradas", en: "Addresses", zh: "地址" },
  visao_geral: { pt: "Visão geral", en: "Overview", zh: "概览" },
  terminar_sessao: {
    pt: "Terminar sessão",
    en: "Sign out",
    zh: "退出登录",
  },
  conta_bem_vindo: {
    pt: "Bem-vindo de volta",
    en: "Welcome back",
    zh: "欢迎回来",
  },
  conta_login_texto: {
    pt: "Entre na sua conta para acompanhar pedidos, moradas e dados de contacto.",
    en: "Sign in to manage your orders, addresses and contact details.",
    zh: "登录以管理您的订单、地址和联系方式。",
  },
  email: { pt: "Email", en: "Email", zh: "电子邮箱" },
  palavra_passe: {
    pt: "Palavra-passe",
    en: "Password",
    zh: "密码",
  },
  entrar: { pt: "Entrar", en: "Sign in", zh: "登录" },
  criar_conta: {
    pt: "Criar conta",
    en: "Create account",
    zh: "创建账户",
  },
  conta_registo_titulo: {
    pt: "Criar a sua conta",
    en: "Create your account",
    zh: "创建您的账户",
  },
  conta_registo_texto: {
    pt: "Crie uma conta para guardar moradas e acompanhar os seus pedidos com mais facilidade.",
    en: "Create an account to save addresses and track your orders more easily.",
    zh: "创建账户，轻松保存地址并跟踪订单。",
  },
  primeiro_nome: {
    pt: "Primeiro nome",
    en: "First name",
    zh: "名字",
  },
  ultimo_nome: {
    pt: "Último nome",
    en: "Last name",
    zh: "姓氏",
  },
  conta_nao_membro: {
    pt: "Ainda não tem conta?",
    en: "Not a member yet?",
    zh: "还没有账户？",
  },
  conta_ja_membro: {
    pt: "Já tem conta?",
    en: "Already a member?",
    zh: "已有账户？",
  },
  conta_verificacao: {
    pt: "Enviamos um link de verificação para {email}. Verifique o seu email e depois entre.",
    en: "We sent a verification link to {email}. Verify your email, then sign in.",
    zh: "我们已向 {email} 发送验证链接。请验证邮箱后登录。",
  },
  conta_termos_aviso: {
    pt: "Ao criar uma conta, aceita a nossa Política de Privacidade e os Termos de Serviço.",
    en: "By creating an account, you agree to our Privacy Policy and Terms of Service.",
    zh: "创建账户即表示您同意我们的隐私政策和服务条款。",
  },
  conta_beneficio_1: {
    pt: "Acompanhe o estado dos pedidos",
    en: "Track the status of your orders",
    zh: "跟踪订单状态",
  },
  conta_beneficio_2: {
    pt: "Guarde moradas para compras futuras",
    en: "Save addresses for future purchases",
    zh: "保存地址以便下次购买",
  },
  conta_beneficio_3: {
    pt: "Consulte históricos de compras e serviços",
    en: "Review purchase and service history",
    zh: "查看购买和服务记录",
  },
  conta_ajuda_titulo: {
    pt: "Ainda precisa de ajuda?",
    en: "Still need help?",
    zh: "还需要帮助？",
  },
  conta_ajuda_texto: {
    pt: "A nossa equipa está disponível para ajudar com a sua conta e os seus pedidos.",
    en: "Our team is available to help with your account and orders.",
    zh: "我们的团队随时为您提供账户和订单方面的帮助。",
  },
  falar_smbb: {
    pt: "Falar com a SMBB",
    en: "Talk to SMBB",
    zh: "联系 SMBB",
  },
  conta_ola: { pt: "Olá", en: "Hello", zh: "您好" },
  conta_entrou_como: {
    pt: "Sessão iniciada como",
    en: "Signed in as",
    zh: "当前登录",
  },
  conta_perfil: { pt: "Perfil", en: "Profile", zh: "个人资料" },
  conta_perfil_concluido: {
    pt: "preenchido",
    en: "completed",
    zh: "已完成",
  },
  conta_moradas_guardadas: {
    pt: "guardadas",
    en: "saved",
    zh: "已保存",
  },
  conta_pedidos_recentes: {
    pt: "Pedidos recentes",
    en: "Recent orders",
    zh: "最近订单",
  },
  conta_sem_pedidos: {
    pt: "Ainda não tem pedidos registados.",
    en: "You have no orders yet.",
    zh: "您还没有订单。",
  },
  conta_data: { pt: "Data", en: "Date", zh: "日期" },
  conta_numero: { pt: "Número", en: "Number", zh: "编号" },
  conta_ver_pedido: {
    pt: "Ver pedido",
    en: "View order",
    zh: "查看订单",
  },
  conta_pedidos_titulo: {
    pt: "Os seus pedidos",
    en: "Your orders",
    zh: "您的订单",
  },
  conta_pedidos_texto: {
    pt: "Consulte o histórico de compras e o estado de cada pedido.",
    en: "Review your purchase history and the status of each order.",
    zh: "查看购买记录和每个订单的状态。",
  },
  conta_perfil_titulo: {
    pt: "Dados do perfil",
    en: "Profile details",
    zh: "个人资料",
  },
  conta_perfil_texto: {
    pt: "Atualize o seu nome, email, telefone e morada de faturação.",
    en: "Update your name, email, phone and billing address.",
    zh: "更新您的姓名、邮箱、电话和账单地址。",
  },
  conta_moradas_titulo: {
    pt: "Moradas de envio",
    en: "Shipping addresses",
    zh: "收货地址",
  },
  conta_moradas_texto: {
    pt: "Guarde as moradas que usa com mais frequência para agilizar o checkout.",
    en: "Save the addresses you use most to speed up checkout.",
    zh: "保存常用地址，加快结账流程。",
  },
  ver_mais: { pt: "Saber mais", en: "Learn more", zh: "了解更多" },
  finalizar_pedido: {
    pt: "Finalizar pedido",
    en: "Complete your order",
    zh: "完成订单",
  },
  checkout_nota: {
    pt: "Confirme os seus dados e as opções de entrega para enviar o pedido.",
    en: "Confirm your details and delivery options to send the order.",
    zh: "确认您的信息与配送选项后提交订单。",
  },
  pagamento_seguro: {
    pt: "Compra segura",
    en: "Secure checkout",
    zh: "安全结账",
  },
  pagina_nao_encontrada: {
    pt: "Página não encontrada",
    en: "Page not found",
    zh: "页面未找到",
  },
  pagina_nao_encontrada_texto: {
    pt: "A página que tentou abrir não existe ou foi movida.",
    en: "The page you tried to open does not exist or has moved.",
    zh: "您尝试打开的页面不存在或已被移动。",
  },
  voltar_inicio: {
    pt: "Voltar ao início",
    en: "Back to home",
    zh: "返回首页",
  },

  // Serviços e Venda
  venda: { pt: "Venda", en: "Sales", zh: "销售" },
  loja: { pt: "Loja", en: "Store", zh: "商店" },
  venda_texto: {
    pt: "Catálogo de extintores, suportes, acessórios e sinalização.",
    en: "Catalog of fire extinguishers, brackets, accessories and signage.",
    zh: "灭火器、支架、配件和标识牌目录。",
  },
  venda_intro: {
    pt: "Leia o QR Code para aceder ao catálogo de produtos organizado por categorias.",
    en: "Scan the QR Code to open the product catalog organized by category.",
    zh: "扫描二维码即可查看按类别分类的产品目录。",
  },
  qr_ajuda: {
    pt: "Aponte a câmara do telemóvel para o QR Code ou abra o link acima.",
    en: "Point your phone camera at the QR Code or open the link above.",
    zh: "请用手机摄像头扫描二维码，或打开上方链接。",
  },
  manutencao: { pt: "Manutenção", en: "Maintenance", zh: "维护保养" },
  manutencao_texto: {
    pt: "Recarga de extintores, manutenção preventiva e corretiva.",
    en: "Extinguisher refilling, preventive and corrective maintenance.",
    zh: "灭火器充装、预防性与纠正性维护。",
  },

  // Catálogo
  catalogo: { pt: "Catálogo", en: "Catalog", zh: "产品目录" },
  pesquisar_produto: {
    pt: "Pesquisar produto...",
    en: "Search products...",
    zh: "搜索产品...",
  },
  limpar_pesquisa: {
    pt: "Limpar pesquisa",
    en: "Clear search",
    zh: "清除搜索",
  },
  erro_carregar_produtos: {
    pt: "Não foi possível carregar os produtos.",
    en: "Products could not be loaded.",
    zh: "无法加载产品。",
  },
  voltar_carrinho: {
    pt: "Voltar ao carrinho",
    en: "Back to cart",
    zh: "返回购物车",
  },
  navegacao_breadcrumb: {
    pt: "Navegação estrutural",
    en: "Breadcrumb navigation",
    zh: "面包屑导航",
  },
  sem_produtos: {
    pt: "Nenhum produto encontrado.",
    en: "No products found.",
    zh: "未找到产品。",
  },
  ver_carrinho: {
    pt: "Ver carrinho",
    en: "View cart",
    zh: "查看购物车",
  },
  todos: { pt: "Todos", en: "All", zh: "全部" },
  sob_consulta: {
    pt: "Sob consulta",
    en: "On request",
    zh: "询价",
  },
  smbb_descricao: {
    pt: "SMBB - Segurança Contra Incêndios",
    en: "SMBB - Fire Safety",
    zh: "SMBB - 消防安全",
  },
  aberto: { pt: "Aberto", en: "Open", zh: "营业中" },
  compromisso_smbb: {
    pt: "A sua segurança é o nosso compromisso.",
    en: "Your safety is our commitment.",
    zh: "您的安全是我们的承诺。",
  },
  extintores: { pt: "Extintores", en: "Fire extinguishers", zh: "灭火器" },
  extintores_texto: {
    pt: "Os extintores que a empresa vende.",
    en: "The fire extinguishers we sell.",
    zh: "本公司销售的灭火器。",
  },
  suportes: { pt: "Suportes", en: "Brackets", zh: "支架" },
  suportes_texto: {
    pt: "Os 2 tipos de suportes para extintores.",
    en: "The 2 types of extinguisher brackets.",
    zh: "两种灭火器支架。",
  },
  acessorios: { pt: "Acessórios", en: "Accessories", zh: "配件" },
  acessorios_texto: {
    pt: "Todos os tipos de acessórios.",
    en: "All types of accessories.",
    zh: "各类配件。",
  },
  sinalizacao: { pt: "Sinalização", en: "Signage", zh: "标识牌" },
  sinalizacao_texto: {
    pt: "Todas as placas de sinalização.",
    en: "All safety signs.",
    zh: "各类安全标识牌。",
  },
  catalogo_hero_titulo: {
    pt: "Tudo o que precisa para proteger pessoas e instalações",
    en: "Everything you need to protect people and facilities",
    zh: "保护人员和设施所需的一切",
  },
  catalogo_hero_texto: {
    pt: "Explore extintores, suportes, acessórios e sinalização de segurança. Escolha uma categoria ou pesquise para encontrar o produto certo.",
    en: "Browse fire extinguishers, brackets, accessories and safety signage. Pick a category or search to find the right product.",
    zh: "浏览灭火器、支架、配件和安全标识牌。选择分类或搜索，找到适合的产品。",
  },
  resultados: {
    pt: "{count} produtos",
    en: "{count} products",
    zh: "{count} 件产品",
  },
  sem_resultados_titulo: {
    pt: "Nenhum produto corresponde à pesquisa",
    en: "No products match your search",
    zh: "没有符合搜索条件的产品",
  },
  sem_resultados_texto: {
    pt: "Tente outra palavra-chave ou remova os filtros para ver todo o catálogo.",
    en: "Try a different keyword or clear the filters to see the full catalog.",
    zh: "请尝试其他关键词，或清除筛选以查看全部产品。",
  },
  limpar_filtros: {
    pt: "Limpar filtros",
    en: "Clear filters",
    zh: "清除筛选",
  },
  destaque: { pt: "Destaques", en: "Featured", zh: "推荐" },
  nome_az: { pt: "Nome (A-Z)", en: "Name (A-Z)", zh: "名称（A-Z）" },
  catalogo_assistencia_titulo: {
    pt: "Não encontra o que procura?",
    en: "Can't find what you're looking for?",
    zh: "找不到所需产品？",
  },
  catalogo_assistencia_texto: {
    pt: "Fale connosco e ajudamos a identificar o equipamento certo para o seu espaço.",
    en: "Talk to us and we'll help you identify the right equipment for your space.",
    zh: "联系我们，我们将帮助您为您的场所选择合适的设备。",
  },

  // Manutenção
  recarga: {
    pt: "Recarga de Extintores",
    en: "Extinguisher refill",
    zh: "灭火器充装",
  },
  recarga_texto: {
    pt: "Solicite a recarga do seu extintor.",
    en: "Request a refill for your extinguisher.",
    zh: "申请灭火器充装服务。",
  },
  preventiva: {
    pt: "Preventiva e Corretiva",
    en: "Preventive and corrective",
    zh: "预防性与纠正性维护",
  },
  preventiva_texto: {
    pt: "Revisão e reparação do seu extintor.",
    en: "Inspection and repair of your extinguisher.",
    zh: "灭火器检查与维修。",
  },
  info_extintor: {
    pt: "Informações do Extintor",
    en: "Extinguisher details",
    zh: "灭火器信息",
  },
  quilos: { pt: "Quilos (Kg)", en: "Weight (Kg)", zh: "重量（公斤）" },
  tipo: { pt: "Tipo", en: "Type", zh: "类型" },
  po_quimico: { pt: "Pó Químico", en: "Dry chemical powder", zh: "干粉" },
  estado_extintor: {
    pt: "Estado do extintor",
    en: "Extinguisher condition",
    zh: "灭火器状态",
  },
  componentes: {
    pt: "Componentes a substituir",
    en: "Parts to replace",
    zh: "需更换的部件",
  },
  info_cliente: {
    pt: "Informações do Cliente",
    en: "Customer details",
    zh: "客户信息",
  },
  nome: { pt: "Nome", en: "Name", zh: "姓名" },
  telefone: { pt: "Telefone", en: "Phone", zh: "电话" },
  solicitar: { pt: "Solicitar", en: "Request", zh: "提交申请" },
  a_enviar: { pt: "A enviar...", en: "Sending...", zh: "发送中..." },
  pedido_enviado: { pt: "Pedido enviado", en: "Request sent", zh: "申请已提交" },
  referencia: { pt: "Referência", en: "Reference", zh: "参考编号" },
  contacto_breve: {
    pt: "A empresa entrará em contacto consigo em breve.",
    en: "The company will contact you shortly.",
    zh: "公司将尽快与您联系。",
  },
  novo_pedido: {
    pt: "Fazer novo pedido",
    en: "New request",
    zh: "提交新申请",
  },

  // Serviços (páginas)
  servicos_hero_titulo: {
    pt: "Equipamentos e manutenção de combate a incêndios",
    en: "Fire safety equipment and maintenance",
    zh: "消防设备与维护服务",
  },
  servicos_hero_texto: {
    pt: "Vendemos extintores, suportes, acessórios e sinalização, e asseguramos a recarga e a manutenção dos seus equipamentos.",
    en: "We supply extinguishers, brackets, accessories and signage, and handle the refilling and maintenance of your equipment.",
    zh: "我们提供灭火器、支架、配件和安全标识牌，并负责设备的充装与维护。",
  },
  manutencao_hero_texto: {
    pt: "Escolha o serviço indicado para o seu extintor. Preencha o pedido e a equipa SMBB confirma os detalhes consigo.",
    en: "Choose the service that fits your extinguisher. Submit the request and the SMBB team confirms the details with you.",
    zh: "请为您的灭火器选择合适的服务。提交申请后，SMBB 团队将与您确认相关细节。",
  },
  venda_bullet_1: {
    pt: "Extintores de pó químico e acessórios",
    en: "Dry chemical extinguishers and accessories",
    zh: "干粉灭火器及配件",
  },
  venda_bullet_2: {
    pt: "Suportes, sinalização e peças de reposição",
    en: "Brackets, signage and replacement parts",
    zh: "支架、标识牌和备件",
  },
  venda_bullet_3: {
    pt: "Apoio na escolha do equipamento certo",
    en: "Support choosing the right equipment",
    zh: "协助选择合适设备",
  },
  manutencao_bullet_1: {
    pt: "Recarga de extintores de pó químico",
    en: "Dry chemical extinguisher refilling",
    zh: "干粉灭火器充装",
  },
  manutencao_bullet_2: {
    pt: "Manutenção preventiva e corretiva",
    en: "Preventive and corrective maintenance",
    zh: "预防性与纠正性维护",
  },
  manutencao_bullet_3: {
    pt: "Revisão e substituição de componentes",
    en: "Inspection and replacement of parts",
    zh: "检查与更换部件",
  },
  recarga_bullet_1: {
    pt: "Recarga de extintores de pó químico",
    en: "Dry chemical extinguisher refilling",
    zh: "干粉灭火器充装",
  },
  recarga_bullet_2: {
    pt: "Verificação de pressão e componentes",
    en: "Pressure and component check",
    zh: "压力与部件检查",
  },
  recarga_bullet_3: {
    pt: "Registo do serviço para controlo interno",
    en: "Service record for your internal control",
    zh: "提供服务记录以便内部管理",
  },
  preventiva_bullet_1: {
    pt: "Inspeção do estado do extintor",
    en: "Inspection of the extinguisher condition",
    zh: "检查灭火器状态",
  },
  preventiva_bullet_2: {
    pt: "Reparação e substituição de peças",
    en: "Repair and replacement of parts",
    zh: "维修与更换部件",
  },
  preventiva_bullet_3: {
    pt: "Recomendações para manter o equipamento operacional",
    en: "Recommendations to keep the equipment operational",
    zh: "提供保持设备可用的建议",
  },
  servico_info_titulo: {
    pt: "O que precisa saber",
    en: "What you need to know",
    zh: "须知信息",
  },
  servico_info_texto: {
    pt: "Preencha os dados do extintor e o seu contacto. Confirmamos o serviço, o prazo e a recolha por telefone ou WhatsApp.",
    en: "Fill in the extinguisher details and your contact. We confirm the service, timing and pickup by phone or WhatsApp.",
    zh: "请填写灭火器信息和您的联系方式。我们将通过电话或 WhatsApp 确认服务、时间和取件安排。",
  },
  servicos_cta_titulo: {
    pt: "Precisa de ajuda a escolher?",
    en: "Need help choosing?",
    zh: "需要帮助选择？",
  },
  servicos_cta_texto: {
    pt: "Fale com a equipa SMBB para confirmar disponibilidade, quantidades ou o serviço mais adequado ao seu espaço.",
    en: "Talk to the SMBB team to confirm availability, quantities or the service that best fits your space.",
    zh: "联系 SMBB 团队，确认库存、数量或最适合您场所的服务。",
  },
  servicos_venda_info_titulo: {
    pt: "Catálogo digital",
    en: "Digital catalog",
    zh: "电子目录",
  },
  servicos_venda_info_texto: {
    pt: "O catálogo está organizado por categorias e pode ser consultado diretamente no telemóvel, sem instalar aplicações.",
    en: "The catalog is organized by category and can be opened directly on your phone, with no app to install.",
    zh: "目录按类别整理，可直接在手机上查看，无需安装应用。",
  },

  enviar_solicitacao: {
    pt: "Enviar solicitação",
    en: "Send request",
    zh: "提交申请",
  },
  resumo_carrinho: {
    pt: "Resumo do carrinho",
    en: "Cart summary",
    zh: "购物车摘要",
  },
  total: { pt: "Total", en: "Total", zh: "总计" },
  nome_cliente: { pt: "Nome do Cliente", en: "Customer name", zh: "客户姓名" },
  solicitacao_enviada: {
    pt: "Solicitação enviada",
    en: "Request sent",
    zh: "申请已提交",
  },
  pedido_n: { pt: "Pedido nº", en: "Order no.", zh: "订单号" },
  acompanhar: {
    pt: "Pode acompanhar o estado na página Pedidos, pesquisando pelo seu telefone.",
    en: "You can follow the status on the Orders page by searching with your phone number.",
    zh: "您可在“订单”页面通过电话号码查询订单状态。",
  },
  descarregar_fatura: {
    pt: "Descarregar fatura (PDF)",
    en: "Download invoice (PDF)",
    zh: "下载形式发票（PDF）",
  },
  ir_pedidos: { pt: "Ir para Pedidos", en: "Go to Orders", zh: "前往订单页面" },
  carrinho_vazio: {
    pt: "Carrinho vazio",
    en: "Your cart is empty",
    zh: "购物车为空",
  },
  ver_catalogo: { pt: "Ver catálogo", en: "View catalog", zh: "查看产品目录" },

  // Pedidos
  pedidos_intro: {
    pt: "Escreva o número de telefone que indicou no pedido para ver o estado das suas compras e serviços.",
    en: "Enter the phone number you used in your request to see the status of your purchases and services.",
    zh: "请输入下单时填写的电话号码，查看您的购买和服务进度。",
  },
  placeholder_telefone: {
    pt: "O seu número de telefone",
    en: "Your phone number",
    zh: "您的电话号码",
  },
  pesquisar: { pt: "Pesquisar", en: "Search", zh: "查询" },
  a_pesquisar: { pt: "A pesquisar...", en: "Searching...", zh: "查询中..." },
  sem_resultados: {
    pt: "Não encontrámos pedidos para este número.",
    en: "We found no orders for this number.",
    zh: "未找到该号码的订单。",
  },
  compras: { pt: "Compras", en: "Purchases", zh: "购买订单" },
  col_n: { pt: "Nº", en: "No.", zh: "编号" },
  col_data: { pt: "Data", en: "Date", zh: "日期" },
  col_produtos: { pt: "Produtos", en: "Products", zh: "产品" },
  col_total: { pt: "Total", en: "Total", zh: "总计" },
  col_estado: { pt: "Estado", en: "Status", zh: "状态" },
  col_fatura: { pt: "Fatura", en: "Invoice", zh: "发票" },
  col_ref: { pt: "Ref.", en: "Ref.", zh: "编号" },
  col_servico: { pt: "Serviço", en: "Service", zh: "服务" },
  col_extintor: { pt: "Extintor", en: "Extinguisher", zh: "灭火器" },

  // Estados
  estado_recebido: { pt: "Recebido", en: "Received", zh: "已接收" },
  estado_em_analise: { pt: "Em análise", en: "Under review", zh: "审核中" },
  estado_confirmado: { pt: "Confirmado", en: "Confirmed", zh: "已确认" },
  estado_em_andamento: { pt: "Em andamento", en: "In progress", zh: "进行中" },
  estado_concluido: { pt: "Concluído", en: "Completed", zh: "已完成" },
  estado_cancelado: { pt: "Cancelado", en: "Cancelled", zh: "已取消" },
  estado_em_preparacao: {
    pt: "Em preparação",
    en: "Being prepared",
    zh: "准备中",
  },
  estado_entregue: { pt: "Entregue", en: "Delivered", zh: "已交付" },
    // Rodapé, resumo e início
  sobre_smbb: {
    pt: "A SMBB é uma empresa especializada na comercialização de equipamentos e acessórios de segurança e combate a incêndios, oferecendo soluções de qualidade para a proteção de pessoas, patrimónios e instalações. Disponibilizamos uma variedade de produtos, incluindo extintores, apoios, mangueiras, manómetros e placas de sinalização, procurando atender às necessidades de empresas, instituições e clientes particulares.",
    en: "SMBB is a company specializing in the sale of safety and firefighting equipment and accessories, offering quality solutions for the protection of people, property and facilities. We provide a wide range of products, including fire extinguishers, brackets, hoses, pressure gauges and signage plates, aiming to meet the needs of companies, institutions and private customers.",
    zh: "SMBB 是一家专业从事安全与消防设备及配件销售的公司，为人员、财产和设施的保护提供优质解决方案。我们提供多种产品，包括灭火器、支架、消防水带、压力表和标识牌，致力于满足企业、机构和私人客户的需求。",
  },
  categorias: { pt: "Categorias", en: "Categories", zh: "分类" },
  colecoes: { pt: "Coleções", en: "Collections", zh: "系列" },
  apoio: { pt: "Apoio ao cliente", en: "Customer service", zh: "客户服务" },
  info_envio: {
    pt: "Informações de envio",
    en: "Shipping information",
    zh: "配送信息",
  },
  politica_devolucao: {
    pt: "Política de devolução",
    en: "Return policy",
    zh: "退货政策",
  },
  politica_devolucao_texto: {
    pt: "A SMBB procura garantir a satisfação dos seus clientes através da comercialização de produtos de qualidade. Caso o cliente receba um produto com defeito de fabrico, danificado ou diferente do solicitado, poderá solicitar a sua devolução ou substituição, mediante apresentação do comprovativo de compra.\n\nAs solicitações de devolução deverão ser comunicadas à nossa equipa num prazo de até 7 dias após a recepção do produto. Os artigos deverão estar acompanhados da embalagem original e dos respetivos acessórios, sempre que aplicável.\n\nNão serão aceites devoluções de produtos danificados por utilização inadequada, negligência ou manuseamento incorreto. Cada pedido será analisado pela nossa equipa, que informará o cliente sobre os procedimentos de substituição ou eventual reembolso, conforme as condições aplicáveis e a legislação em vigor.",
    en: "SMBB aims to ensure customer satisfaction through the sale of quality products. If a customer receives a product with a manufacturing defect, damaged or different from the item ordered, they may request its return or replacement, upon presentation of proof of purchase.\n\nReturn requests must be communicated to our team within 7 days of receipt of the product. Items must be accompanied by the original packaging and the respective accessories, where applicable.\n\nWe do not accept returns of products damaged by improper use, negligence or incorrect handling. Each request will be reviewed by our team, which will inform the customer about the replacement procedures or possible refund, in accordance with the applicable conditions and legislation in force.",
    zh: "SMBB 致力于通过销售优质产品来确保客户满意。如果客户收到的产品存在制造缺陷、损坏或与所订购的产品不符，可在提供购买凭证后申请退货或换货。\n\n退货申请须在收到产品后 7 天内通知我们的团队。物品应附上原包装及相应配件（如适用）。\n\n对于因使用不当、疏忽或操作不正确而损坏的产品，我们不接受退货。每项申请将由我们的团队审核，并根据适用条件和现行法规，告知客户换货或可能退款的流程。",
  },
  devolucao_prazo: {
    pt: "Pode devolver artigos no prazo de {dias} dias após a entrega. As devoluções são efetuadas por correio.",
    en: "You can return items within {dias} days of delivery. Returns are made by post.",
    zh: "您可在收货后 {dias} 天内退货。退货通过邮寄方式进行。",
  },
  devolucao_gratis: {
    pt: "O envio da devolução é gratuito.",
    en: "Return shipping is free.",
    zh: "退货运费免费。",
  },
  devolucao_custo: {
    pt: "Os custos de envio da devolução são suportados pelo cliente.",
    en: "Return shipping costs are paid by the customer.",
    zh: "退货运费由客户承担。",
  },
  envio_intro: {
    pt: "Os pedidos para {pais} seguem com as tarifas e prazos de entrega indicados abaixo.",
    en: "Orders to {pais} ship with the rates and delivery times shown below.",
    zh: "发往 {pais} 的订单按下方的运费和配送时间发送。",
  },
  envio_taxa: { pt: "Tarifa de envio", en: "Shipping rate", zh: "运费" },
  envio_processamento: {
    pt: "Tempo de processamento",
    en: "Processing time",
    zh: "处理时间",
  },
  envio_prazo: {
    pt: "Prazo de entrega",
    en: "Delivery time",
    zh: "配送时间",
  },
  envio_dias_uteis: {
    pt: "dias úteis",
    en: "business days",
    zh: "个工作日",
  },
  envio_dias_uteis_apos: {
    pt: "dias úteis após o envio",
    en: "business days after dispatch",
    zh: "个工作日（发货后）",
  },
  envio_checkout: {
    pt: "Os métodos de envio disponíveis e os custos finais são apresentados no checkout.",
    en: "Available shipping methods and final costs are shown at checkout.",
    zh: "可选配送方式和最终费用将在结账时显示。",
  },
  politicas_indisponiveis: {
    pt: "As informações desta política ainda não foram publicadas para esta região.",
    en: "Policy details for this region have not been published yet.",
    zh: "该地区的相关政策信息尚未发布。",
  },
  gratis: { pt: "Grátis", en: "Free", zh: "免费" },
  termos: { pt: "Termos de serviço", en: "Terms of service", zh: "服务条款" },
  termos_servico_texto: {
    pt: "Ao utilizar o website ou adquirir produtos da SMBB, o cliente declara estar de acordo com os presentes Termos e Condições.\n\nA SMBB disponibiliza equipamentos e acessórios de segurança e combate a incêndios, incluindo extintores, apoios, mangueiras, manómetros e placas de sinalização. Todos os produtos estão sujeitos à disponibilidade de stock e às condições comerciais apresentadas no momento da aquisição.\n\nOs preços, características e especificações dos produtos poderão ser atualizados sem aviso prévio. A empresa compromete-se a fornecer informações claras e verdadeiras sobre os produtos comercializados, procurando assegurar a melhor experiência de compra.\n\nO cliente é responsável por fornecer informações corretas durante o processo de encomenda e por utilizar os equipamentos adquiridos de acordo com as recomendações do fabricante e as normas de segurança aplicáveis.\n\nA SMBB reserva-se o direito de atualizar os presentes Termos e Condições sempre que necessário, sendo as alterações publicadas nesta página.",
    en: "By using the website or purchasing products from SMBB, the customer declares that they agree to these Terms and Conditions.\n\nSMBB provides safety and firefighting equipment and accessories, including fire extinguishers, brackets, hoses, pressure gauges and signage plates. All products are subject to stock availability and the commercial conditions presented at the time of purchase.\n\nPrices, features and specifications of products may be updated without prior notice. The company is committed to providing clear and accurate information about the products sold, aiming to ensure the best purchasing experience.\n\nThe customer is responsible for providing correct information during the ordering process and for using the equipment acquired in accordance with the manufacturer's recommendations and applicable safety standards.\n\nSMBB reserves the right to update these Terms and Conditions whenever necessary, with changes published on this page.",
    zh: "通过使用本网站或购买 SMBB 产品，客户即声明同意本条款与条件。\n\nSMBB 提供安全与消防设备及配件，包括灭火器、支架、消防水带、压力表和标识牌。所有产品均以库存情况及购买时公布的商业条件为准。\n\n产品的价格、特性和规格可能会在没有事先通知的情况下更新。公司致力于对所售产品提供清晰、真实的信息，力图确保最佳的购物体验。\n\n客户有责任在下单过程中提供正确的信息，并按照制造商的建议和适用的安全标准使用所购设备。\n\nSMBB 保留在必要时更新本条款与条件的权利，任何变更均将在本页面发布。",
  },
  privacidade: {
    pt: "Política de privacidade",
    en: "Privacy policy",
    zh: "隐私政策",
  },
  politica_privacidade_texto: {
    pt: "A SMBB respeita a privacidade dos seus clientes e compromete-se a proteger os dados pessoais fornecidos através do seu website, formulários de contacto ou outros canais de comunicação.\n\nAs informações recolhidas, como nome, endereço de e-mail, número de telefone e outros dados de contacto, serão utilizadas exclusivamente para responder a solicitações, processar encomendas, prestar informações sobre produtos e serviços e melhorar o atendimento ao cliente.\n\nA SMBB não comercializa, aluga ou partilha os dados pessoais dos seus clientes com terceiros para fins comerciais. Os dados poderão ser partilhados apenas quando necessário para a prestação dos serviços, cumprimento de obrigações legais ou mediante autorização do titular.\n\nAdotamos medidas técnicas e organizacionais adequadas para proteger as informações contra acesso não autorizado, alteração, divulgação ou destruição.\n\nOs clientes poderão solicitar informações sobre os seus dados pessoais, bem como a sua atualização ou eliminação, através dos canais oficiais de contacto da empresa, respeitando as obrigações legais aplicáveis.\n\nA presente Política de Privacidade poderá ser atualizada sempre que necessário, sendo qualquer alteração publicada nesta página.",
    en: "SMBB respects the privacy of its customers and is committed to protecting the personal data provided through its website, contact forms or other communication channels.\n\nThe information collected, such as name, email address, telephone number and other contact details, will be used exclusively to respond to requests, process orders, provide information about products and services and improve customer service.\n\nSMBB does not sell, rent or share its customers' personal data with third parties for commercial purposes. Data may only be shared when necessary for the provision of services, compliance with legal obligations or with the data subject's authorization.\n\nWe adopt appropriate technical and organizational measures to protect information against unauthorized access, alteration, disclosure or destruction.\n\nCustomers may request information about their personal data, as well as its update or deletion, through the company's official contact channels, in compliance with applicable legal obligations.\n\nThis Privacy Policy may be updated whenever necessary, and any changes will be published on this page.",
    zh: "SMBB 尊重客户的隐私，并致力于保护通过其网站、联系表单或其他沟通渠道提供的个人数据。\n\n所收集的信息，如姓名、电子邮件地址、电话号码及其他联系方式，将仅用于回复请求、处理订单、提供产品和服务信息以及改善客户服务。\n\nSMBB 不会将客户的个人数据出售、出租或与第三方共享用于商业目的。仅在提供服务、履行法律义务或经数据主体授权所必需时，才可能共享数据。\n\n我们采取适当的技术和组织措施，保护信息免受未经授权的访问、更改、披露或破坏。\n\n客户可通过公司的官方联系渠道，要求查询其个人数据，以及更新或删除这些数据，并遵守适用的法律义务。\n\n本隐私政策可在必要时更新，任何变更均将在本页面发布。",
  },
  contacto: { pt: "Contacto", en: "Contact", zh: "联系我们" },
  contacto_hero_titulo: {
    pt: "Fale com a nossa equipa",
    en: "Talk to our team",
    zh: "联系我们的团队",
  },
  contacto_hero_texto: {
    pt: "Tem dúvidas sobre produtos, manutenção ou disponibilidade? Envie-nos uma mensagem e respondemos o mais breve possível.",
    en: "Questions about products, maintenance or availability? Send us a message and we'll reply as soon as possible.",
    zh: "对产品、维护或库存有疑问？给我们留言，我们会尽快回复。",
  },
  contacto_info_titulo: {
    pt: "Informações de contacto",
    en: "Contact information",
    zh: "联系信息",
  },
  whatsapp_direto: {
    pt: "WhatsApp direto",
    en: "Direct WhatsApp",
    zh: "WhatsApp 直达",
  },
  enviar_mensagem: {
    pt: "Envie uma mensagem",
    en: "Send a message",
    zh: "发送消息",
  },
  solicitacao_hero_texto: {
    pt: "Confirme os seus dados e envie o pedido. A equipa SMBB entra em contacto para confirmar disponibilidade e entrega.",
    en: "Confirm your details and send the request. The SMBB team will contact you to confirm availability and delivery.",
    zh: "确认您的信息并提交订单。SMBB 团队将与您联系以确认库存和配送。",
  },
  assunto: { pt: "Assunto", en: "Subject", zh: "主题" },
  mensagem: { pt: "Mensagem", en: "Message", zh: "消息" },
  enviar: { pt: "Enviar", en: "Send", zh: "发送" },
  campo_obrigatorio: {
    pt: "Este campo é obrigatório.",
    en: "This field is required.",
    zh: "此字段为必填项。",
  },
  telefone_invalido: {
    pt: "Introduza um número de telefone válido.",
    en: "Enter a valid phone number.",
    zh: "请输入有效的电话号码。",
  },
  nome_invalido: {
    pt: "Nome inválido.",
    en: "Invalid name.",
    zh: "姓名无效。",
  },
  mensagem_enviada: {
    pt: "Mensagem enviada com sucesso.",
    en: "Message sent successfully.",
    zh: "消息发送成功。",
  },
  localizacao: { pt: "Localização", en: "Location", zh: "位置" },
  horario: { pt: "Horário", en: "Opening hours", zh: "营业时间" },
  endereco_smbb: {
    pt: "Cidade do Século, Bloco K2-12-1\n11 de Novembro, Kilamba Shopping",
    en: "Cidade do Século, Bloco K2-12-1\n11 de Novembro, Kilamba Shopping",
    zh: "Cidade do Século, Bloco K2-12-1\n11 de Novembro, Kilamba Shopping",
  },
  telefone_smbb: {
    pt: "+244 951 116 116",
    en: "+244 951 116 116",
    zh: "+244 951 116 116",
  },
  horario_smbb: {
    pt: "Segunda - Sexta:\n7h às 17h\nSábado e Domingo:\n7h às 12h",
    en: "Monday - Friday:\n7h to 17h\nSaturday and Sunday:\n7h to 12h",
    zh: "周一至周五：\n7:00 至 17:00\n周六、周日：\n7:00 至 12:00",
  },
  pesquisa: { pt: "Pesquisa", en: "Search", zh: "搜索" },
  direitos: {
    pt: "Todos os direitos reservados.",
    en: "All rights reserved.",
    zh: "版权所有。",
  },
  resumo: { pt: "Resumo", en: "Summary", zh: "摘要" },
  envio: { pt: "Envio", en: "Shipping", zh: "运费" },
  desconto: { pt: "Desconto", en: "Discount", zh: "折扣" },
  impostos: { pt: "Impostos", en: "Taxes", zh: "税费" },
  subtotal_sem_envio: {
    pt: "Subtotal (sem envio e impostos)",
    en: "Subtotal (excl. shipping and taxes)",
    zh: "小计（不含运费和税费）",
  },
  obrigado: { pt: "Obrigado!", en: "Thank you!", zh: "谢谢！" },
  pedido_confirmado: {
    pt: "O seu pedido foi recebido com sucesso.",
    en: "Your order was placed successfully.",
    zh: "您的订单已成功提交。",
  },
  pedido_confirmado_titulo: {
    pt: "Pedido confirmado",
    en: "Order confirmed",
    zh: "订单已确认",
  },
  confirmacao_email: {
    pt: "Enviámos os detalhes da confirmação para",
    en: "We have sent the order confirmation details to",
    zh: "我们已将订单确认信息发送至",
  },
  data_pedido: { pt: "Data do pedido", en: "Order date", zh: "订单日期" },
  numero_pedido: {
    pt: "Número do pedido",
    en: "Order number",
    zh: "订单编号",
  },
  estado_pedido: {
    pt: "Estado do pedido",
    en: "Order status",
    zh: "订单状态",
  },
  estado_pagamento: {
    pt: "Estado do pagamento",
    en: "Payment status",
    zh: "支付状态",
  },
  detalhes_pedido: {
    pt: "Detalhes do pedido",
    en: "Order details",
    zh: "订单详情",
  },
  voltar_resumo: {
    pt: "Voltar à visão geral",
    en: "Back to overview",
    zh: "返回概览",
  },
  precisa_ajuda: {
    pt: "Precisa de ajuda?",
    en: "Need help?",
    zh: "需要帮助？",
  },
  devolucoes_trocas: {
    pt: "Devoluções e trocas",
    en: "Returns & exchanges",
    zh: "退货与换货",
  },
  metodo: { pt: "Método", en: "Method", zh: "方式" },
  morada_envio: {
    pt: "Morada de envio",
    en: "Shipping address",
    zh: "收货地址",
  },
  metodo_pagamento: {
    pt: "Método de pagamento",
    en: "Payment method",
    zh: "支付方式",
  },
  detalhes_pagamento: {
    pt: "Detalhes do pagamento",
    en: "Payment details",
    zh: "支付详情",
  },
  pagamento: { pt: "Pagamento", en: "Payment", zh: "支付" },
  pago_em: { pt: "pago em", en: "paid at", zh: "支付时间" },
  resumo_pedido: {
    pt: "Resumo do pedido",
    en: "Order summary",
    zh: "订单摘要",
  },
  estado_nao_enviado: {
    pt: "Não enviado",
    en: "Not fulfilled",
    zh: "未发货",
  },
  estado_parcialmente_enviado: {
    pt: "Parcialmente enviado",
    en: "Partially fulfilled",
    zh: "部分发货",
  },
  estado_enviado: { pt: "Enviado", en: "Fulfilled", zh: "已发货" },
  estado_nao_pago: { pt: "Não pago", en: "Not paid", zh: "未支付" },
  estado_aguarda_pagamento: {
    pt: "Aguarda pagamento",
    en: "Awaiting payment",
    zh: "等待支付",
  },
  estado_pago: { pt: "Pago", en: "Paid", zh: "已支付" },
  estado_parcialmente_reembolsado: {
    pt: "Parcialmente reembolsado",
    en: "Partially refunded",
    zh: "部分退款",
  },
  estado_reembolsado: {
    pt: "Reembolsado",
    en: "Refunded",
    zh: "已退款",
  },
  verificar_email: {
    pt: "Verificação de email",
    en: "Email verification",
    zh: "邮箱验证",
  },
  a_verificar_email: {
    pt: "A verificar o seu email...",
    en: "Verifying your email...",
    zh: "正在验证您的邮箱……",
  },
  email_verificado: {
    pt: "O seu email foi verificado. Já pode entrar na sua conta.",
    en: "Your email is verified. You can now sign in to your account.",
    zh: "您的邮箱已验证。现在可以登录您的账户。",
  },
  link_verificacao_invalido: {
    pt: "Este link de verificação é inválido ou expirou. Entre para receber um novo email de verificação.",
    en: "This verification link is invalid or has expired. Sign in to receive a new verification email.",
    zh: "该验证链接无效或已过期。请登录以获取新的验证邮件。",
  },
  ir_entrar: {
    pt: "Ir para entrar",
    en: "Go to sign in",
    zh: "前往登录",
  },
  pedido_teste: {
    pt: "O seu pedido de teste foi criado com sucesso.",
    en: "Your test order was successfully created.",
    zh: "您的测试订单已成功创建。",
  },
  pedido_teste_texto: {
    pt: "Agora pode concluir a configuração da loja no admin.",
    en: "You can now complete setting up your store in the admin.",
    zh: "您现在可以在后台完成商店设置。",
  },
  configuracao_admin: {
    pt: "Concluir configuração no admin",
    en: "Complete setup in admin",
    zh: "在后台完成设置",
  },
  transferencia_titulo: {
    pt: "Transferência do pedido {id}",
    en: "Transfer request for order {id}",
    zh: "订单 {id} 的转让申请",
  },
  transferencia_texto: {
    pt: "Recebeu um pedido para transferir a propriedade do seu pedido ({id}). Se concordar, pode aprovar a transferência no botão abaixo.",
    en: "You have received a request to transfer ownership of your order ({id}). If you agree, you can approve the transfer with the button below.",
    zh: "您收到了一项转让订单（{id}）所有权的申请。如同意，可通过下方按钮批准转让。",
  },
  transferencia_texto_2: {
    pt: "Ao aceitar, o novo titular assume todas as responsabilidades e permissões associadas a este pedido.",
    en: "If you accept, the new owner takes over all responsibilities and permissions associated with this order.",
    zh: "接受后，新持有人将承担与该订单相关的所有责任和权限。",
  },
  transferencia_texto_3: {
    pt: "Se não reconhece este pedido ou pretende manter a propriedade, não é necessário fazer nada.",
    en: "If you do not recognize this request or wish to retain ownership, no further action is required.",
    zh: "如果您不认识此申请或希望保留所有权，则无需采取任何操作。",
  },
  transferencia_aceitar: {
    pt: "Aceitar transferência",
    en: "Accept transfer",
    zh: "接受转让",
  },
  transferencia_recusar: {
    pt: "Recusar transferência",
    en: "Decline transfer",
    zh: "拒绝转让",
  },
  transferencia_aceite_titulo: {
    pt: "Pedido transferido",
    en: "Order transferred",
    zh: "订单已转让",
  },
  transferencia_aceite_texto: {
    pt: "O pedido {id} foi transferido com sucesso para o novo titular.",
    en: "Order {id} has been successfully transferred to the new owner.",
    zh: "订单 {id} 已成功转让给新持有人。",
  },
  transferencia_recusa_titulo: {
    pt: "Transferência recusada",
    en: "Transfer declined",
    zh: "转让已拒绝",
  },
  transferencia_recusa_texto: {
    pt: "A transferência do pedido {id} foi recusada com sucesso.",
    en: "Transfer of order {id} has been successfully declined.",
    zh: "订单 {id} 的转让已成功拒绝。",
  },
  transferencia_erro: {
    pt: "Ocorreu um erro ao processar a transferência. Tente novamente.",
    en: "There was an error processing the transfer. Please try again.",
    zh: "处理转让时出错，请重试。",
  },
  mensagem_erro: {
    pt: "Mensagem de erro",
    en: "Error message",
    zh: "错误信息",
  },
  home_titulo: {
    pt: "Equipamentos de segurança contra incêndio",
    en: "Fire safety equipment",
    zh: "消防安全设备",
  },
  home_texto: {
    pt: "Extintores, suportes, acessórios, sinalização e serviços de manutenção.",
    en: "Fire extinguishers, brackets, accessories, signage and maintenance services.",
    zh: "灭火器、支架、配件、标识牌及维护保养服务。",
  },
  home_servicos: { pt: "Ver serviços", en: "View services", zh: "查看服务" },
  home_pedidos: {
    pt: "Consultar pedidos",
    en: "Check orders",
    zh: "查询订单",
  },
    // Menu, carrinho e produto
  menu: { pt: "Menu", en: "Menu", zh: "菜单" },
  fechar_menu: { pt: "Fechar menu", en: "Close menu", zh: "关闭菜单" },
  quantidade: { pt: "Quantidade", en: "Quantity", zh: "数量" },
  remover: { pt: "Remover", en: "Remove", zh: "删除" },
  subtotal: { pt: "Subtotal", en: "Subtotal", zh: "小计" },
  sem_impostos: { pt: "sem impostos", en: "excl. taxes", zh: "不含税" },
  ir_carrinho: {
    pt: "Ir para o carrinho",
    en: "Go to cart",
    zh: "前往购物车",
  },
  carrinho_vazio_msg: {
    pt: "O seu carrinho está vazio.",
    en: "Your cart is empty.",
    zh: "您的购物车是空的。",
  },
  item: { pt: "Artigo", en: "Item", zh: "商品" },
  preco: { pt: "Preço", en: "Price", zh: "单价" },
  carrinho_vazio_texto: {
    pt: "Não tem nada no carrinho. Explore o catálogo para ver os nossos produtos.",
    en: "You don't have anything in your cart. Browse the catalog to see our products.",
    zh: "您的购物车是空的。请浏览产品目录查看我们的产品。",
  },
  carrinho_hero_texto: {
    pt: "Reveja os artigos, ajuste as quantidades e envie o seu pedido de orçamento.",
    en: "Review your items, adjust quantities and send your request for a quote.",
    zh: "查看商品、调整数量并提交报价申请。",
  },
  continuar_a_comprar: {
    pt: "Continuar a comprar",
    en: "Continue shopping",
    zh: "继续购物",
  },
  artigos: { pt: "artigos", en: "items", zh: "件商品" },
  pedido_orcamento_nota: {
    pt: "Este pedido será enviado como solicitação de orçamento. A equipa SMBB confirma disponibilidade, preço final e entrega.",
    en: "This order will be sent as a quote request. The SMBB team confirms availability, final price and delivery.",
    zh: "此订单将作为报价申请提交。SMBB 团队将确认库存、最终价格和配送。",
  },
  em_stock: { pt: "Em stock", en: "In stock", zh: "有货" },
  sem_stock: { pt: "Sem stock", en: "Out of stock", zh: "缺货" },
  selecionar_variante: {
    pt: "Selecione uma variante",
    en: "Select a variant",
    zh: "请选择规格",
  },
  adicionar_carrinho: {
    pt: "Adicionar ao carrinho",
    en: "Add to cart",
    zh: "加入购物车",
  },
    // Pesquisa, ordenação e telemóvel
  pesquisar_produtos: {
    pt: "Pesquisar produtos",
    en: "Search products",
    zh: "搜索产品",
  },
  escreva_pesquisa: {
    pt: "Escreva para pesquisar produtos.",
    en: "Start typing to search for products.",
    zh: "输入关键词搜索产品。",
  },
  erro_pesquisa: {
    pt: "Não foi possível pesquisar os produtos",
    en: "Couldn't search products",
    zh: "无法搜索产品",
  },
  nenhum_produto: {
    pt: "Nenhum produto encontrado para",
    en: "No products found for",
    zh: "未找到相关产品：",
  },
  ordenar_por: { pt: "Ordenar por", en: "Sort by", zh: "排序方式" },
  mais_recentes: {
    pt: "Mais recentes",
    en: "Latest arrivals",
    zh: "最新上架",
  },
  preco_asc: {
    pt: "Preço: do mais baixo ao mais alto",
    en: "Price: low to high",
    zh: "价格：从低到高",
  },
  preco_desc: {
    pt: "Preço: do mais alto ao mais baixo",
    en: "Price: high to low",
    zh: "价格：从高到低",
  },
  selecionar_opcoes: {
    pt: "Selecione as opções",
    en: "Select options",
    zh: "选择选项",
  },
  selecionar: { pt: "Selecione", en: "Select", zh: "选择" },
  desde: { pt: "Desde", en: "From", zh: "起价" },
  disponibilidade: {
    pt: "Disponibilidade",
    en: "Availability",
    zh: "库存状态",
  },
  garantia_qualidade: {
    pt: "Qualidade garantida",
    en: "Quality guaranteed",
    zh: "品质保证",
  },
  apoio_especializado: {
    pt: "Apoio especializado",
    en: "Expert support",
    zh: "专业支持",
  },
  entrega_combinada: {
    pt: "Entrega combinada",
    en: "Delivery arranged",
    zh: "协商配送",
  },
  fechar: { pt: "Fechar", en: "Close", zh: "关闭" },
    // Pesquisa e produto
  fechar_pesquisa: {
    pt: "Fechar pesquisa",
    en: "Close search",
    zh: "关闭搜索",
  },
  info_produto: {
    pt: "Informações do produto",
    en: "Product information",
    zh: "产品信息",
  },
  entrega: { pt: "Entrega", en: "Delivery", zh: "配送" },
  material: { pt: "Material", en: "Material", zh: "材质" },
  pais_origem: { pt: "País de origem", en: "Country of origin", zh: "原产国" },
  peso: { pt: "Peso", en: "Weight", zh: "重量" },
  dimensoes: { pt: "Dimensões", en: "Dimensions", zh: "尺寸" },
  entrega_titulo: {
    pt: "Entrega ou levantamento",
    en: "Delivery or pick-up",
    zh: "配送或自提",
  },
  entrega_texto: {
    pt: "A entrega ou o levantamento é combinado com a empresa depois de o pedido ser confirmado.",
    en: "Delivery or pick-up is arranged with the company once your order is confirmed.",
    zh: "订单确认后，公司将与您协商配送或自提事宜。",
  },
  produtos_relacionados: {
    pt: "Produtos relacionados",
    en: "Related products",
    zh: "相关产品",
  },
  relacionados_texto: {
    pt: "Pode também querer ver estes produtos.",
    en: "You might also want to check out these products.",
    zh: "您可能还想看看这些产品。",
  },
   enviar_whatsapp: {
    pt: "Enviar por WhatsApp",
    en: "Send via WhatsApp",
    zh: "通过 WhatsApp 发送",
  },
  whatsapp_ajuda: {
    pt: "Toque para enviar o seu pedido diretamente ao WhatsApp da empresa.",
    en: "Tap to send your request directly to the company's WhatsApp.",
    zh: "点击即可将您的申请直接发送到公司的 WhatsApp。",
  },
    partilhar_fatura: {
    pt: "Partilhar a fatura (PDF) por WhatsApp",
    en: "Share the invoice (PDF) via WhatsApp",
    zh: "通过 WhatsApp 分享发票（PDF）",
  },
    partilha_falhou: {
    pt: "Não foi possível partilhar neste dispositivo. Descarregue a fatura e envie-a pelo WhatsApp.",
    en: "Sharing isn't available on this device. Download the invoice and send it via WhatsApp.",
    zh: "此设备无法分享。请先下载发票，再通过 WhatsApp 发送。",
  },
  // Area de conta: pedidos, moradas e perfil
  ver_detalhes: { pt: "Ver detalhes", en: "View details", zh: "查看详情" },
  mais: { pt: "mais", en: "more", zh: "更多" },
  nenhum_pedido_titulo: {
    pt: "Ainda não tem pedidos",
    en: "No orders yet",
    zh: "暂无订单",
  },
  nenhum_pedido_texto: {
    pt: "Quando fizer um pedido, ele aparecerá aqui para poder acompanhá-lo.",
    en: "When you place an order it will show up here so you can track it.",
    zh: "下单后，订单将显示在这里，方便您跟踪。",
  },
  apelido: { pt: "Apelido", en: "Last name", zh: "姓氏" },
  empresa: { pt: "Empresa", en: "Company", zh: "公司" },
  endereco: { pt: "Endereço", en: "Address", zh: "地址" },
  endereco_2: {
    pt: "Apartamento, bloco, etc.",
    en: "Apartment, block, etc.",
    zh: "公寓、楼栋等",
  },
  codigo_postal: {
    pt: "Código postal",
    en: "Postal code",
    zh: "邮政编码",
  },
  cidade: { pt: "Cidade", en: "City", zh: "城市" },
  provincia: { pt: "Província / Estado", en: "Province / State", zh: "省 / 州" },
  pais: { pt: "País", en: "Country", zh: "国家" },
  cancelar: { pt: "Cancelar", en: "Cancel", zh: "取消" },
  guardar: { pt: "Guardar", en: "Save", zh: "保存" },
  guardar_alteracoes: {
    pt: "Guardar alterações",
    en: "Save changes",
    zh: "保存更改",
  },
  editar: { pt: "Editar", en: "Edit", zh: "编辑" },
  apagar: { pt: "Apagar", en: "Remove", zh: "删除" },
  nova_morada: { pt: "Nova morada", en: "New address", zh: "新地址" },
  adicionar_morada: {
    pt: "Adicionar morada",
    en: "Add address",
    zh: "添加地址",
  },
  editar_morada: { pt: "Editar morada", en: "Edit address", zh: "编辑地址" },
  sem_moradas: {
    pt: "Ainda não guardou nenhuma morada.",
    en: "You haven't saved any addresses yet.",
    zh: "您尚未保存任何地址。",
  },
  morada_predefinida: {
    pt: "Predefinida",
    en: "Default",
    zh: "默认",
  },
  atualizado_sucesso: {
    pt: "{campo} atualizado com sucesso",
    en: "{campo} updated successfully",
    zh: "{campo} 已更新",
  },
  erro_generico: {
    pt: "Ocorreu um erro. Tente novamente.",
    en: "An error occurred. Please try again.",
    zh: "发生错误，请重试。",
  },
  faturas_titulo: {
    pt: "Faturação",
    en: "Billing",
    zh: "账单",
  },
  morada_faturacao: {
    pt: "Morada de faturação",
    en: "Billing address",
    zh: "账单地址",
  },
  sem_morada_faturacao: {
    pt: "Sem morada de faturação",
    en: "No billing address",
    zh: "无账单地址",
  },
  palavra_passe_oculta: {
    pt: "A palavra-passe não é apresentada por motivos de segurança.",
    en: "The password is not shown for security reasons.",
    zh: "出于安全原因，密码不予显示。",
  },
  palavra_passe_antiga: {
    pt: "Palavra-passe atual",
    en: "Current password",
    zh: "当前密码",
  },
  palavra_passe_nova: {
    pt: "Nova palavra-passe",
    en: "New password",
    zh: "新密码",
  },
  confirmar_palavra_passe: {
    pt: "Confirmar palavra-passe",
    en: "Confirm password",
    zh: "确认密码",
  },
  transferir_pedido_titulo: {
    pt: "Transferir um pedido",
    en: "Order transfers",
    zh: "订单转让",
  },
  transferir_pedido_texto: {
    pt: "Não encontra o pedido que procura? Associe um pedido à sua conta.",
    en: "Can't find the order you are looking for? Connect an order to your account.",
    zh: "找不到您要的订单？将订单关联到您的账户。",
  },
  id_pedido: { pt: "ID do pedido", en: "Order ID", zh: "订单 ID" },
  pedir_transferencia: {
    pt: "Pedir transferência",
    en: "Request transfer",
    zh: "申请转让",
  },
  transferencia_pedida: {
    pt: "Transferência do pedido {id} solicitada",
    en: "Transfer for order {id} requested",
    zh: "已申请转让订单 {id}",
  },
  transferencia_email_enviado: {
    pt: "Email de pedido de transferência enviado para {email}",
    en: "Transfer request email sent to {email}",
    zh: "转让申请邮件已发送至 {email}",
  },

  // Checkout
  revisao: { pt: "Revisão", en: "Review", zh: "核对" },
  continuar_entrega: {
    pt: "Continuar para entrega",
    en: "Continue to delivery",
    zh: "继续配送",
  },
  continuar_pagamento: {
    pt: "Continuar para pagamento",
    en: "Continue to payment",
    zh: "继续支付",
  },
  continuar_revisao: {
    pt: "Continuar para revisão",
    en: "Continue to review",
    zh: "继续核对",
  },
  fazer_pedido: { pt: "Fazer pedido", en: "Place order", zh: "提交订单" },
  selecionar_metodo_pagamento: {
    pt: "Selecione um método de pagamento",
    en: "Select a payment method",
    zh: "请选择支付方式",
  },
  carregando: { pt: "A carregar...", en: "Loading...", zh: "加载中..." },
  dados_contacto: {
    pt: "Dados de contacto",
    en: "Contact details",
    zh: "联系信息",
  },
  usar_morada_guardada: {
    pt: "Olá {nome}, quer usar uma das suas moradas guardadas?",
    en: "Hi {nome}, do you want to use one of your saved addresses?",
    zh: "您好 {nome}，是否使用已保存的地址？",
  },
  escolher_morada: {
    pt: "Escolher morada",
    en: "Choose an address",
    zh: "选择地址",
  },
  faturacao_igual_envio: {
    pt: "Morada de faturação igual à de envio",
    en: "Billing address same as shipping address",
    zh: "账单地址与收货地址相同",
  },
  moradas_iguais: {
    pt: "A morada de faturação e a de envio são iguais.",
    en: "Billing and delivery address are the same.",
    zh: "账单地址与收货地址相同。",
  },
  selecione_pais: {
    pt: "Selecione o país",
    en: "Select country",
    zh: "选择国家",
  },
  metodo_envio: {
    pt: "Método de envio",
    en: "Shipping method",
    zh: "配送方式",
  },
  como_entregar: {
    pt: "Como quer receber a sua encomenda",
    en: "How would you like your order delivered",
    zh: "您希望如何收货",
  },
  levantar_pedido: {
    pt: "Levantar a encomenda",
    en: "Pick up your order",
    zh: "自提订单",
  },
  escolher_loja: {
    pt: "Escolha uma loja perto de si",
    en: "Choose a store near you",
    zh: "选择附近的商店",
  },
  introduzir_detalhes_pagamento: {
    pt: "Introduza os dados de pagamento:",
    en: "Enter your payment details:",
    zh: "请输入支付信息：",
  },
  outro_passo_pagamento: {
    pt: "Aparecerá um novo passo",
    en: "Another step will appear",
    zh: "将显示下一步",
  },
  cartao_oferta: {
    pt: "Cartão oferta",
    en: "Gift card",
    zh: "礼品卡",
  },
  revisao_termos: {
    pt: "Ao clicar em Fazer pedido, confirma que leu e aceita os Termos de Utilização, os Termos de Venda e a Política de Devoluções, e que tomou conhecimento da Política de Privacidade da SMBB.",
    en: "By clicking the Place Order button, you confirm that you have read, understand and accept our Terms of Use, Terms of Sale and Returns Policy, and acknowledge that you have read SMBB's Privacy Policy.",
    zh: "点击“提交订单”即表示您已阅读、理解并接受我们的使用条款、销售条款和退货政策，并已知悉 SMBB 的隐私政策。",
  },
  adicionar_codigo_promocional: {
    pt: "Adicionar código promocional",
    en: "Add promotion code",
    zh: "添加优惠码",
  },
  codigo_promocional: {
    pt: "Código promocional",
    en: "Promotion code",
    zh: "优惠码",
  },
  aplicar: { pt: "Aplicar", en: "Apply", zh: "应用" },
  codigos_aplicados: {
    pt: "Promoções aplicadas:",
    en: "Promotions applied:",
    zh: "已应用的优惠：",
  },
  remover_codigo_desconto: {
    pt: "Remover código de desconto",
    en: "Remove discount code from order",
    zh: "移除折扣码",
  },
} satisfies Record<string, Texto>

export type Chave = keyof typeof D

export const localeDe = (idioma: Idioma): string =>
  idioma === "en" ? "en-GB" : idioma === "zh" ? "zh-CN" : "pt-PT"

export function t(idioma: Idioma, chave: Chave): string {
  const e: Texto = D[chave]
  if (idioma === "pt-zh") return `${e.pt} / ${e.zh}`
  return e[idioma]
}

const ESTADOS: Record<string, Chave> = {
  Recebido: "estado_recebido",
  "Em análise": "estado_em_analise",
  Confirmado: "estado_confirmado",
  "Em andamento": "estado_em_andamento",
  Concluído: "estado_concluido",
  Cancelado: "estado_cancelado",
  "Em preparação": "estado_em_preparacao",
  Entregue: "estado_entregue",
}

export function tEstado(idioma: Idioma, valor: string): string {
  const chave = ESTADOS[valor]
  return chave ? t(idioma, chave) : valor
}

const ESTADOS_ENCOMENDA: Record<string, Chave> = {
  not_fulfilled: "estado_nao_enviado",
  partially_fulfilled: "estado_parcialmente_enviado",
  fulfilled: "estado_enviado",
  not_paid: "estado_nao_pago",
  awaiting: "estado_aguarda_pagamento",
  captured: "estado_pago",
  partially_refunded: "estado_parcialmente_reembolsado",
  refunded: "estado_reembolsado",
  canceled: "estado_cancelado",
}

export function tEstadoEncomenda(idioma: Idioma, valor: string): string {
  const chave = ESTADOS_ENCOMENDA[valor]
  if (chave) {
    return t(idioma, chave)
  }

  const legivel = valor.split("_").join(" ")
  return legivel.slice(0, 1).toUpperCase() + legivel.slice(1)
}

const CATEGORIAS_FIXAS: Record<string, Chave> = {
  extintores: "extintores",
  suportes: "suportes",
  acessorios: "acessorios",
  sinalizacao: "sinalizacao",
}

export function tCategoria(
  idioma: Idioma,
  handle: string,
  nome: string
): string {
  const chave = CATEGORIAS_FIXAS[handle]
  return chave ? t(idioma, chave) : nome
}

// Idioma da loja -> idioma do Medusa (os códigos activos no admin)
export const LOCALE_MEDUSA: Record<Idioma, string> = {
  pt: "pt-PT",
  en: "en-US",
  zh: "zh-CN",
  "pt-zh": "pt-PT",
}

export const LOCALE_SECUNDARIO = "zh-CN"