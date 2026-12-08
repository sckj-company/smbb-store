"use client"

import { MagnifyingGlass } from "@medusajs/icons"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useEffect, useRef, useState } from "react"

import useToggleState from "@lib/hooks/use-toggle-state"
import { pesquisarProdutos } from "@lib/data/pesquisa"
import { useIdioma } from "@lib/i18n/use-idioma"
import { t } from "@lib/i18n/dicionario"
import { Text } from "@modules/common/components/ui"
import SearchDrawer from "./drawer"
import SearchHit, { ProductHit } from "./hit"

const DEBOUNCE_MS = 300

const SearchPanel = ({
  onNavigate,
  countryCode,
}: {
  onNavigate: () => void
  countryCode: string
}) => {
  const idioma = useIdioma()
  const [termo, setTermo] = useState("")
  const [resultados, setResultados] = useState<ProductHit[]>([])
  const [estado, setEstado] = useState<"parado" | "a_pesquisar" | "erro">(
    "parado"
  )
  const pedido = useRef(0)

  useEffect(() => {
    const texto = termo.trim()
    if (texto.length < 2) {
      setResultados([])
      setEstado("parado")
      return
    }

    const id = ++pedido.current
    setEstado("a_pesquisar")

    const timer = setTimeout(async () => {
      try {
        const r = await pesquisarProdutos(texto, countryCode)
        if (id !== pedido.current) return
        setResultados(r)
        setEstado("parado")
      } catch {
        if (id === pedido.current) setEstado("erro")
      }
    }, DEBOUNCE_MS)

    return () => clearTimeout(timer)
  }, [termo, countryCode, idioma])

  const texto = termo.trim()

  return (
    <>
      <div className="flex items-center gap-x-3 border-b border-ui-border-base px-4">
        <MagnifyingGlass className="shrink-0 text-ui-fg-muted" />
        <input
          type="search"
          value={termo}
          onChange={(event) => setTermo(event.target.value)}
          placeholder={t(idioma, "pesquisar_produtos")}
          aria-label={t(idioma, "pesquisar_produtos")}
          autoFocus
          className="txt-medium w-full bg-transparent py-4 text-ui-fg-base outline-none placeholder:text-ui-fg-muted"
          data-testid="search-input"
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        {texto.length < 2 ? (
          <Text
            className="px-4 py-6 text-center text-ui-fg-muted"
            data-testid="search-empty"
          >
            {t(idioma, "escreva_pesquisa")}
          </Text>
        ) : estado === "erro" ? (
          <Text
            className="px-4 py-6 text-center text-ui-fg-error"
            data-testid="search-error"
          >
            {t(idioma, "erro_pesquisa")}
          </Text>
        ) : estado === "a_pesquisar" ? (
          <Text
            className="px-4 py-6 text-center text-ui-fg-muted"
            data-testid="search-loading"
          >
            {t(idioma, "a_pesquisar")}
          </Text>
        ) : resultados.length > 0 ? (
          <ul className="py-2" data-testid="search-results">
            {resultados.map((hit) => (
              <SearchHit key={hit.id} hit={hit} onNavigate={onNavigate} />
            ))}
          </ul>
        ) : (
          <Text
            className="px-4 py-6 text-center text-ui-fg-subtle"
            data-testid="search-no-results"
          >
            {t(idioma, "nenhum_produto")} &quot;{texto}&quot;
          </Text>
        )}
      </div>
    </>
  )
}

const Search = () => {
  const { state: isOpen, open, close } = useToggleState()
  const { countryCode } = useParams<{ countryCode: string }>()
  const idioma = useIdioma()

  return (
    <>
      <Link
        href={`/${countryCode}/search`}
        onClick={(event) => {
          event.preventDefault()
          open()
        }}
        aria-label={t(idioma, "pesquisar_produtos")}
        className="flex items-center hover:text-ui-fg-base"
        data-testid="nav-search-button"
      >
        <MagnifyingGlass />
      </Link>

      <SearchDrawer isOpen={isOpen} close={close}>
        {isOpen && (
          <SearchPanel onNavigate={close} countryCode={countryCode} />
        )}
      </SearchDrawer>
    </>
  )
}

export default Search