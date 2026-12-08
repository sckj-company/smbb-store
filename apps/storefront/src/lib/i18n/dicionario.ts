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

  // Solicitação (carrinho)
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
} satisfies Record<string, Texto>

export type Chave = keyof typeof D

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