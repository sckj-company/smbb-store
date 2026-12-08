"use client"

import FastDelivery from "@modules/common/icons/fast-delivery"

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

const ProductInfoTab = ({ product }: ProductTabsProps) => {
  const idioma = useIdioma()

  return (
    <div className="text-small-regular py-8">
      <div className="grid grid-cols-1 gap-y-4 xsmall:grid-cols-2 xsmall:gap-x-8">
        <div className="flex flex-col gap-y-4">
          <div>
            <span className="font-semibold">{t(idioma, "material")}</span>
            <p>{product.material ? product.material : "-"}</p>
          </div>
          <div>
            <span className="font-semibold">{t(idioma, "pais_origem")}</span>
            <p>{product.origin_country ? product.origin_country : "-"}</p>
          </div>
          <div>
            <span className="font-semibold">{t(idioma, "tipo")}</span>
            <p>{product.type ? product.type.value : "-"}</p>
          </div>
        </div>
        <div className="flex flex-col gap-y-4">
          <div>
            <span className="font-semibold">{t(idioma, "peso")}</span>
            <p>{product.weight ? `${product.weight} g` : "-"}</p>
          </div>
          <div>
            <span className="font-semibold">{t(idioma, "dimensoes")}</span>
            <p>
              {product.length && product.width && product.height
                ? `${product.length} x ${product.width} x ${product.height}`
                : "-"}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

const ShippingInfoTab = () => {
  const idioma = useIdioma()

  return (
    <div className="text-small-regular py-8">
      <div className="grid grid-cols-1 gap-y-8">
        <div className="flex items-start gap-x-2">
          <FastDelivery />
          <div>
            <span className="font-semibold">{t(idioma, "entrega_titulo")}</span>
            <p className="max-w-sm">{t(idioma, "entrega_texto")}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductTabs