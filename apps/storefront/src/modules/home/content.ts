import type { Idioma } from "@lib/i18n/dicionario"

export type HomeCategory = {
  handle: string
  name: string
  description: string
  cta: string
}

export type HomeCopy = {
  meta: {
    title: string
    description: string
  }
  hero: {
    eyebrow: string
    title: string
    titleHighlight: string
    description: string
    primaryCta: string
    secondaryCta: string
    imageAlt: string
    badge: string
    cardTitle: string
    cardText: string
    stat1Value: string
    stat1Label: string
    stat2Value: string
    stat2Label: string
    stat3Value: string
    stat3Label: string
  }
  trust: { title: string; text: string }[]
  categories: {
    eyebrow: string
    title: string
    description: string
    cta: string
    items: HomeCategory[]
  }
  products: {
    eyebrow: string
    title: string
    description: string
    cta: string
    view: string
    from: string
    emptyTitle: string
    emptyText: string
  }
  services: {
    eyebrow: string
    title: string
    description: string
    saleTitle: string
    saleText: string
    saleBullets: string[]
    saleCta: string
    maintenanceTitle: string
    maintenanceText: string
    maintenanceBullets: string[]
    maintenanceCta: string
    processTitle: string
    steps: { title: string; text: string }[]
  }
  about: {
    eyebrow: string
    title: string
    text: string
    bullets: string[]
    statValue: string
    statLabel: string
    imageAlt: string
    cta: string
  }
  sectors: {
    eyebrow: string
    title: string
    items: string[]
  }
  contact: {
    eyebrow: string
    title: string
    text: string
    call: string
    whatsapp: string
    whatsappMessage: string
    map: string
    addressLabel: string
    hoursLabel: string
  }
}

const PT: HomeCopy = {
  meta: {
    title: "SMBB — Segurança contra incêndios em Luanda",
    description:
      "Extintores, suportes, acessórios, sinalização e manutenção especializada. Soluções de segurança contra incêndios para empresas, condomínios e particulares em Luanda.",
  },
  hero: {
    eyebrow: "Segurança contra incêndios · Luanda",
    title: "Proteja o que",
    titleHighlight: "mais importa.",
    description:
      "Extintores, suportes, acessórios, sinalização e manutenção especializada. Soluções completas para empresas, condomínios e particulares — com o apoio técnico da SMBB.",
    primaryCta: "Explorar catálogo",
    secondaryCta: "Falar com especialista",
    imageAlt: "Extintores de incêndio SMBB",
    badge: "Loja física no Kilamba",
    cardTitle: "Manutenção certificada",
    cardText: "Recarga, revisão e reparação de extintores.",
    stat1Value: "4",
    stat1Label: "categorias de produtos",
    stat2Value: "PT · EN · 中文",
    stat2Label: "atendimento multilíngue",
    stat3Value: "Luanda",
    stat3Label: "entrega e levantamento",
  },
  trust: [
    {
      title: "Produtos de confiança",
      text: "Equipamentos selecionados para máxima fiabilidade.",
    },
    {
      title: "Aconselhamento técnico",
      text: "Ajudamos a escolher a solução certa.",
    },
    {
      title: "Entrega combinada",
      text: "Entrega ou levantamento após confirmação.",
    },
    {
      title: "Manutenção especializada",
      text: "Recarga, revisão e reparação.",
    },
  ],
  categories: {
    eyebrow: "Catálogo",
    title: "Tudo o que precisa para estar protegido.",
    description:
      "Soluções organizadas por categoria, para empresas, instituições e clientes particulares.",
    cta: "Ver catálogo completo",
    items: [
      {
        handle: "extintores",
        name: "Extintores",
        description: "Equipamentos homologados para resposta imediata.",
        cta: "Ver extintores",
      },
      {
        handle: "suportes",
        name: "Suportes",
        description: "Fixação segura e acessível para cada extintor.",
        cta: "Ver suportes",
      },
      {
        handle: "acessorios",
        name: "Acessórios",
        description: "Gatilhos, mangueiras, manómetros e componentes.",
        cta: "Ver acessórios",
      },
      {
        handle: "sinalizacao",
        name: "Sinalização",
        description: "Sinalização clara para percursos e equipamentos.",
        cta: "Ver sinalização",
      },
    ],
  },
  products: {
    eyebrow: "Loja",
    title: "Produtos em destaque",
    description:
      "Uma seleção de equipamentos prontos para entrega ou levantamento em loja.",
    cta: "Explorar todos os produtos",
    view: "Ver produto",
    from: "Preço",
    emptyTitle: "Novos produtos a caminho",
    emptyText: "Fale connosco para conhecer a disponibilidade atual.",
  },
  services: {
    eyebrow: "Serviços",
    title: "Mais do que produtos. Uma parceria de segurança.",
    description:
      "Da escolha do equipamento à manutenção, acompanhamos cada etapa para que a sua proteção nunca falhe.",
    saleTitle: "Venda de equipamentos",
    saleText:
      "Extintores, suportes, acessórios e sinalização com aconselhamento técnico para cada espaço.",
    saleBullets: [
      "Extintores e acessórios",
      "Sinalização de segurança",
      "Apoio na escolha",
    ],
    saleCta: "Explorar loja",
    maintenanceTitle: "Manutenção especializada",
    maintenanceText:
      "Recarga, manutenção preventiva e corretiva para manter os equipamentos em pleno funcionamento.",
    maintenanceBullets: [
      "Recarga de extintores",
      "Revisão preventiva",
      "Reparação corretiva",
    ],
    maintenanceCta: "Solicitar manutenção",
    processTitle: "Como funciona",
    steps: [
      {
        title: "Fale connosco",
        text: "Explique a sua necessidade por telefone, WhatsApp ou formulário.",
      },
      {
        title: "Receba a proposta",
        text: "Indicamos a solução adequada e o orçamento sem compromisso.",
      },
      {
        title: "Nós tratamos do resto",
        text: "Entrega, levantamento ou serviço técnico combinado consigo.",
      },
    ],
  },
  about: {
    eyebrow: "Sobre a SMBB",
    title: "Segurança que se vê. Confiança que se sente.",
    text: "A SMBB é especializada na comercialização de equipamentos e acessórios de segurança e combate a incêndios. Trabalhamos com empresas, instituições, condomínios e clientes particulares, com uma loja física no Kilamba e acompanhamento próximo em cada compra.",
    bullets: [
      "Loja física no Kilamba",
      "Equipa com experiência técnica",
      "Produtos para uso profissional e doméstico",
      "Acompanhamento antes e depois da compra",
    ],
    statValue: "Kilamba",
    statLabel: "Loja e apoio ao cliente",
    imageAlt: "Equipamentos de segurança SMBB",
    cta: "Conhecer os serviços",
  },
  sectors: {
    eyebrow: "Confiança de quem protege",
    title: "Soluções para cada tipo de espaço",
    items: [
      "Empresas",
      "Condomínios",
      "Restaurantes",
      "Indústria",
      "Escritórios",
      "Instituições",
    ],
  },
  contact: {
    eyebrow: "Fale connosco",
    title: "Vamos proteger o seu espaço?",
    text: "Receba aconselhamento técnico sem compromisso. Estamos disponíveis para si.",
    call: "Ligar agora",
    whatsapp: "Enviar WhatsApp",
    whatsappMessage:
      "Olá! Gostaria de saber mais sobre os produtos e serviços da SMBB.",
    map: "Ver localização",
    addressLabel: "Localização",
    hoursLabel: "Horário",
  },
}

const EN: HomeCopy = {
  meta: {
    title: "SMBB — Fire safety in Luanda",
    description:
      "Fire extinguishers, brackets, accessories, signage and specialist maintenance. Fire safety solutions for businesses, residential buildings and homeowners in Luanda.",
  },
  hero: {
    eyebrow: "Fire safety · Luanda",
    title: "Protect what",
    titleHighlight: "matters most.",
    description:
      "Fire extinguishers, brackets, accessories, signage and specialist maintenance. Complete solutions for businesses, residential buildings and homeowners — backed by SMBB's technical expertise.",
    primaryCta: "Browse catalog",
    secondaryCta: "Talk to an expert",
    imageAlt: "SMBB fire extinguishers",
    badge: "Physical store in Kilamba",
    cardTitle: "Certified maintenance",
    cardText: "Refilling, inspection and repair.",
    stat1Value: "4",
    stat1Label: "product categories",
    stat2Value: "PT · EN · 中文",
    stat2Label: "multilingual support",
    stat3Value: "Luanda",
    stat3Label: "delivery and pick-up",
  },
  trust: [
    {
      title: "Trusted products",
      text: "Equipment selected for maximum reliability.",
    },
    {
      title: "Technical guidance",
      text: "We help you choose the right solution.",
    },
    {
      title: "Flexible delivery",
      text: "Delivery or pick-up after confirmation.",
    },
    {
      title: "Specialist maintenance",
      text: "Refilling, inspection and repair.",
    },
  ],
  categories: {
    eyebrow: "Catalog",
    title: "Everything you need to stay protected.",
    description:
      "Solutions organized by category, for businesses, institutions and private customers.",
    cta: "View full catalog",
    items: [
      {
        handle: "extintores",
        name: "Fire extinguishers",
        description: "Certified equipment for immediate response.",
        cta: "View extinguishers",
      },
      {
        handle: "suportes",
        name: "Brackets",
        description: "Safe, accessible mounting for every extinguisher.",
        cta: "View brackets",
      },
      {
        handle: "acessorios",
        name: "Accessories",
        description: "Triggers, hoses, pressure gauges and components.",
        cta: "View accessories",
      },
      {
        handle: "sinalizacao",
        name: "Signage",
        description: "Clear signage for escape routes and equipment.",
        cta: "View signage",
      },
    ],
  },
  products: {
    eyebrow: "Store",
    title: "Featured products",
    description:
      "A selection of equipment ready for delivery or in-store pick-up.",
    cta: "Browse all products",
    view: "View product",
    from: "Price",
    emptyTitle: "New products on the way",
    emptyText: "Contact us to check current availability.",
  },
  services: {
    eyebrow: "Services",
    title: "More than products. A safety partnership.",
    description:
      "From choosing the right equipment to ongoing maintenance, we support every step so your protection never fails.",
    saleTitle: "Equipment sales",
    saleText:
      "Extinguishers, brackets, accessories and signage with technical guidance for every space.",
    saleBullets: [
      "Extinguishers and accessories",
      "Safety signage",
      "Help choosing",
    ],
    saleCta: "Browse store",
    maintenanceTitle: "Specialist maintenance",
    maintenanceText:
      "Refilling, preventive and corrective maintenance to keep your equipment fully operational.",
    maintenanceBullets: [
      "Extinguisher refilling",
      "Preventive inspection",
      "Corrective repair",
    ],
    maintenanceCta: "Request maintenance",
    processTitle: "How it works",
    steps: [
      {
        title: "Get in touch",
        text: "Tell us what you need by phone, WhatsApp or the contact form.",
      },
      {
        title: "Receive a proposal",
        text: "We recommend the right solution and provide a no-obligation quote.",
      },
      {
        title: "We handle the rest",
        text: "Delivery, pick-up or on-site service arranged with you.",
      },
    ],
  },
  about: {
    eyebrow: "About SMBB",
    title: "Safety you can see. Trust you can feel.",
    text: "SMBB specializes in the sale of fire safety and firefighting equipment and accessories. We work with businesses, institutions, residential buildings and private customers, with a physical store in Kilamba and close support at every purchase.",
    bullets: [
      "Physical store in Kilamba",
      "Technically experienced team",
      "Products for professional and home use",
      "Support before and after purchase",
    ],
    statValue: "Kilamba",
    statLabel: "Store and customer support",
    imageAlt: "SMBB safety equipment",
    cta: "Discover our services",
  },
  sectors: {
    eyebrow: "Trusted by those who protect",
    title: "Solutions for every type of space",
    items: [
      "Businesses",
      "Residential buildings",
      "Restaurants",
      "Industry",
      "Offices",
      "Institutions",
    ],
  },
  contact: {
    eyebrow: "Get in touch",
    title: "Ready to protect your space?",
    text: "Get technical advice with no obligation. We are here to help.",
    call: "Call now",
    whatsapp: "Send WhatsApp",
    whatsappMessage:
      "Hello! I would like to know more about SMBB products and services.",
    map: "View location",
    addressLabel: "Location",
    hoursLabel: "Opening hours",
  },
}

const ZH: HomeCopy = {
  meta: {
    title: "SMBB — 罗安达消防安全",
    description:
      "灭火器、支架、配件、标识牌与专业维护。为罗安达的企业、物业和家庭提供消防安全解决方案。",
  },
  hero: {
    eyebrow: "消防安全 · 罗安达",
    title: "守护您",
    titleHighlight: "最珍视的一切。",
    description:
      "灭火器、支架、配件、标识牌与专业维护。为企业、物业和家庭提供完整解决方案，并由 SMBB 提供专业技术支持。",
    primaryCta: "浏览产品目录",
    secondaryCta: "咨询专家",
    imageAlt: "SMBB 灭火器",
    badge: "Kilamba 实体门店",
    cardTitle: "专业维护",
    cardText: "充装、检查与维修。",
    stat1Value: "4",
    stat1Label: "产品分类",
    stat2Value: "PT · EN · 中文",
    stat2Label: "多语言支持",
    stat3Value: "罗安达",
    stat3Label: "配送与自提",
  },
  trust: [
    {
      title: "值得信赖的产品",
      text: "精选设备，可靠耐用。",
    },
    {
      title: "专业技术支持",
      text: "帮助您选择合适方案。",
    },
    {
      title: "灵活配送",
      text: "确认后配送或到店自提。",
    },
    {
      title: "专业维护",
      text: "充装、检查与维修。",
    },
  ],
  categories: {
    eyebrow: "产品目录",
    title: "保护所需，一应俱全。",
    description: "按类别整理的解决方案，适用于企业、机构和私人客户。",
    cta: "查看完整目录",
    items: [
      {
        handle: "extintores",
        name: "灭火器",
        description: "经过认证的设备，即时响应火情。",
        cta: "查看灭火器",
      },
      {
        handle: "suportes",
        name: "支架",
        description: "为每种灭火器提供安全便捷的固定方式。",
        cta: "查看支架",
      },
      {
        handle: "acessorios",
        name: "配件",
        description: "阀门、软管、压力表及配件。",
        cta: "查看配件",
      },
      {
        handle: "sinalizacao",
        name: "标识牌",
        description: "清晰的疏散路线与设备标识。",
        cta: "查看标识牌",
      },
    ],
  },
  products: {
    eyebrow: "商店",
    title: "精选产品",
    description: "精选设备，支持配送或到店自提。",
    cta: "浏览全部产品",
    view: "查看产品",
    from: "价格",
    emptyTitle: "新品即将上架",
    emptyText: "请联系我们了解当前库存。",
  },
  services: {
    eyebrow: "服务",
    title: "不止产品，更是安全伙伴。",
    description: "从设备选型到持续维护，我们全程相伴，让您的防护始终可靠。",
    saleTitle: "设备销售",
    saleText: "提供灭火器、支架、配件和标识牌，并为不同空间提供专业技术建议。",
    saleBullets: ["灭火器及配件", "安全标识牌", "选型指导"],
    saleCta: "浏览商店",
    maintenanceTitle: "专业维护",
    maintenanceText: "提供充装、预防性和纠正性维护，确保设备保持最佳状态。",
    maintenanceBullets: ["灭火器充装", "预防性检查", "纠正性维修"],
    maintenanceCta: "申请维护",
    processTitle: "服务流程",
    steps: [
      {
        title: "联系我们",
        text: "通过电话、WhatsApp 或联系表单告诉我们您的需求。",
      },
      {
        title: "获取方案",
        text: "我们推荐合适的解决方案，并提供无义务报价。",
      },
      {
        title: "交给我们",
        text: "与您安排配送、自提或上门服务。",
      },
    ],
  },
  about: {
    eyebrow: "关于 SMBB",
    title: "看得见的安全，感受得到的信任。",
    text: "SMBB 专注于安全与消防设备及配件的销售。我们服务企业、机构、物业和私人客户，在 Kilamba 设有实体门店，并在每次购买前后提供贴心支持。",
    bullets: [
      "Kilamba 实体门店",
      "经验丰富的技术团队",
      "适合专业与家庭使用",
      "购买前后全程支持",
    ],
    statValue: "Kilamba",
    statLabel: "门店与客户支持",
    imageAlt: "SMBB 安全设备",
    cta: "了解我们的服务",
  },
  sectors: {
    eyebrow: "守护者的信赖",
    title: "适用于各类空间的解决方案",
    items: ["企业", "住宅物业", "餐厅", "工业", "办公室", "机构"],
  },
  contact: {
    eyebrow: "联系我们",
    title: "准备好保护您的空间了吗？",
    text: "获取免费技术咨询，我们随时为您服务。",
    call: "立即致电",
    whatsapp: "发送 WhatsApp",
    whatsappMessage: "您好！我想了解更多 SMBB 的产品和服务。",
    map: "查看位置",
    addressLabel: "位置",
    hoursLabel: "营业时间",
  },
}

function bilingual<T>(pt: T, zh: T): T {
  if (typeof pt === "string") {
    const secondary = zh as unknown as string
    return (secondary && secondary !== pt ? `${pt} / ${secondary}` : pt) as T
  }

  if (Array.isArray(pt)) {
    const secondary = zh as unknown as T[]
    return pt.map((item, index) =>
      bilingual(item, secondary[index])
    ) as unknown as T
  }

  if (pt && typeof pt === "object") {
    const result: Record<string, unknown> = {}
    const source = pt as Record<string, unknown>
    const secondary = zh as Record<string, unknown>

    for (const key of Object.keys(source)) {
      result[key] = bilingual(source[key], secondary[key])
    }

    return result as T
  }

  return pt
}

export function getHomeCopy(idioma: Idioma): HomeCopy {
  if (idioma === "en") return EN
  if (idioma === "zh") return ZH
  if (idioma === "pt-zh") return bilingual(PT, ZH)
  return PT
}
