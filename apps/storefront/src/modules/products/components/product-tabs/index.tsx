"use client"

import { PackageCheck, Truck } from "lucide-react"

import Accordion from "./accordion"
import { HttpTypes } from "@medusajs/types"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const idioma = useIdioma()

  const tabs = [
    {
      chave: "info",
      label: t(idioma, "info_produto"),
      component: <ProductInfoTab product={product} />,
    },
    {
      chave: "entrega",
      label: t(idioma, "entrega"),
      component: <ShippingInfoTab />,
    },
  ]

  return (
    <div className="w-full">
      <Accordion type="multiple">
        {tabs.map((tab) => (
          <Accordion.Item
            key={tab.chave}
            title={tab.label}
            headingSize="medium"
            value={tab.chave}
          >
            {tab.component}
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}

const Linha = ({ rotulo, valor }: { rotulo: string; valor?: string | null }) => (
  <div className="flex flex-col gap-0.5 border-b border-grey-10 py-2.5 last:border-0">
    <dt className="text-[11px] font-semibold uppercase tracking-wide text-grey-40">
      {rotulo}
    </dt>
    <dd className="text-sm text-ink">{valor?.trim() ? valor : "-"}</dd>
  </div>
)

const ProductInfoTab = ({ product }: ProductTabsProps) => {
  const idioma = useIdioma()

  return (
    <dl className="grid grid-cols-1 gap-x-8 pb-4 xsmall:grid-cols-2">
      <Linha rotulo={t(idioma, "material")} valor={product.material} />
      <Linha
        rotulo={t(idioma, "pais_origem")}
        valor={product.origin_country}
      />
      <Linha rotulo={t(idioma, "tipo")} valor={product.type?.value} />
      <Linha
        rotulo={t(idioma, "peso")}
        valor={product.weight ? `${product.weight} g` : undefined}
      />
      <Linha
        rotulo={t(idioma, "dimensoes")}
        valor={
          product.length && product.width && product.height
            ? `${product.length} x ${product.width} x ${product.height}`
            : undefined
        }
      />
    </dl>
  )
}

const ShippingInfoTab = () => {
  const idioma = useIdioma()

  return (
    <div className="flex flex-col gap-4 pb-5">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
          <Truck size={18} aria-hidden />
        </span>
        <div>
          <p className="text-sm font-semibold text-ink">
            {t(idioma, "entrega_titulo")}
          </p>
          <p className="mt-1 max-w-md text-sm leading-6 text-grey-60">
            {t(idioma, "entrega_texto")}
          </p>
        </div>
      </div>
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
          <PackageCheck size={18} aria-hidden />
        </span>
        <div>
          <p className="text-sm font-semibold text-ink">
            {t(idioma, "garantia_qualidade")}
          </p>
          <p className="mt-1 max-w-md text-sm leading-6 text-grey-60">
            {t(idioma, "compromisso_smbb")}
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProductTabs
