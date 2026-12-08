import { Heading, Text } from "@modules/common/components/ui"
import InteractiveLink from "@modules/common/components/interactive-link"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"

const EmptyCartMessage = async () => {
  const idioma = await getIdioma()

  return (
    <div
      className="py-48 px-2 flex flex-col justify-center items-start"
      data-testid="empty-cart-message"
    >
      <Heading
        level="h1"
        className="flex flex-row text-3xl-regular gap-x-2 items-baseline"
      >
        {t(idioma, "carrinho")}
      </Heading>
      <Text className="text-base-regular mt-4 mb-6 max-w-[32rem]">
        {t(idioma, "carrinho_vazio_texto")}
      </Text>
      <div>
        <InteractiveLink href="/catalogo">
          {t(idioma, "ver_catalogo")}
        </InteractiveLink>
      </div>
    </div>
  )
}

export default EmptyCartMessage