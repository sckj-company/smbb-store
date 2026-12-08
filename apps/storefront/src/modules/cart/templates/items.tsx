import repeat from "@lib/util/repeat"
import { HttpTypes } from "@medusajs/types"
import { Heading, Table } from "@modules/common/components/ui"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import { tituloPorProduto } from "@lib/i18n/titulos-carrinho"

import Item from "@modules/cart/components/item"
import SkeletonLineItem from "@modules/skeletons/components/skeleton-line-item"

type ItemsTemplateProps = {
  cart?: HttpTypes.StoreCart
}

const ItemsTemplate = async ({ cart }: ItemsTemplateProps) => {
  const idioma = await getIdioma()
  const items = cart?.items
  const titulos = cart ? await tituloPorProduto(cart) : {}

  return (
    <div>
      <div className="pb-3 flex items-center">
        <Heading className="text-[2rem] leading-[2.75rem]">
          {t(idioma, "carrinho")}
        </Heading>
      </div>
      <Table>
        <Table.Header className="hidden border-t-0 small:table-header-group">
          <Table.Row className="text-ui-fg-subtle txt-medium-plus">
            <Table.HeaderCell className="!pl-0">
              {t(idioma, "item")}
            </Table.HeaderCell>
            <Table.HeaderCell></Table.HeaderCell>
            <Table.HeaderCell>{t(idioma, "quantidade")}</Table.HeaderCell>
            <Table.HeaderCell className="hidden small:table-cell">
              {t(idioma, "preco")}
            </Table.HeaderCell>
            <Table.HeaderCell className="!pr-0 text-right">
              {t(idioma, "total")}
            </Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {items
            ? items
                .sort((a, b) => {
                  return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
                })
                .map((item) => {
                  return (
                    <Item
                      key={item.id}
                      item={item}
                      currencyCode={cart?.currency_code}
                      titulo={titulos[item.product_id ?? ""]}
                    />
                  )
                })
            : repeat(5).map((i) => {
                return <SkeletonLineItem key={i} />
              })}
        </Table.Body>
      </Table>
    </div>
  )
}

export default ItemsTemplate