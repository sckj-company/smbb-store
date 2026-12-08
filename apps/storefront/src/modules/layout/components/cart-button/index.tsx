import { retrieveCart } from "@lib/data/cart"
import { tituloPorProduto } from "@lib/i18n/titulos-carrinho"
import CartDropdown from "../cart-dropdown"

export default async function CartButton() {
  const cart = await retrieveCart().catch(() => null)
  const titulos = cart ? await tituloPorProduto(cart) : {}

  return <CartDropdown cart={cart} titulos={titulos} />
}