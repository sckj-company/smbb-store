"use client"

import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
  Transition,
} from "@headlessui/react"
import { useRouter } from "next/navigation"
import { Fragment, useTransition } from "react"
import ReactCountryFlag from "react-country-flag"

import { definirIdioma } from "@lib/i18n/acoes"
import { IDIOMAS, type Idioma } from "@lib/i18n/dicionario"

const BANDEIRAS: Record<Idioma, string[]> = {
  pt: ["PT"],
  en: ["GB"],
  zh: ["CN"],
  "pt-zh": ["PT", "CN"],
}

function Bandeira({
  codigo,
  largura = 16,
  altura = 12,
}: {
  codigo: Idioma
  largura?: number
  altura?: number
}) {
  return (
    <span className="flex items-center -space-x-1">
      {BANDEIRAS[codigo].map((pais) => (
        <ReactCountryFlag
          key={pais}
          svg
          countryCode={pais}
          style={{ width: largura, height: altura, borderRadius: 2 }}
        />
      ))}
    </span>
  )
}

export default function SeletorIdioma({
  atual,
  rotulo,
  variante = "botao",
  posicao = "baixo",
}: {
  atual: Idioma
  rotulo: string
  variante?: "botao" | "nav"
  posicao?: "baixo" | "cima"
}) {
  const router = useRouter()
  const [pendente, iniciar] = useTransition()
  const selecionado = IDIOMAS.find((i) => i.codigo === atual) ?? IDIOMAS[0]
  const nav = variante === "nav"

  const trocar = (codigo: Idioma) => {
    if (codigo === atual) return
    iniciar(async () => {
      await definirIdioma(codigo)
      window.dispatchEvent(new Event("idioma-mudou"))
      router.refresh()
    })
  }

  return (
    <Listbox value={atual} onChange={trocar} disabled={pendente}>
      <div className={nav ? "relative h-full w-full" : "relative"}>
        <ListboxButton
          aria-label={rotulo}
          className={
            nav
              ? "focus-brand flex h-full w-full flex-col items-center justify-center gap-1 text-grey-40 transition-colors hover:text-grey-60"
              : "focus-brand flex h-9 items-center gap-2 rounded-lg border border-brand-200 bg-white px-2 text-brand-700 transition-colors hover:border-brand-300 hover:bg-brand-50"
          }
        >
          {nav ? (
            <>
              <Bandeira codigo={atual} largura={20} altura={14} />
              <span className="whitespace-nowrap text-[10px] font-medium">
                {rotulo}
              </span>
            </>
          ) : (
            <>
              <Bandeira codigo={atual} />
              <span className="hidden text-sm small:inline">
                {selecionado.rotulo}
              </span>
            </>
          )}
        </ListboxButton>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-150"
          enterFrom="opacity-0 translate-y-1"
          enterTo="opacity-100 translate-y-0"
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 translate-y-1"
        >
          <ListboxOptions
            className={`absolute right-0 z-[900] w-48 overflow-hidden rounded-lg border border-brand-100 bg-white py-1 shadow-xl focus:outline-none ${
              posicao === "cima"
                ? "bottom-[calc(100%+8px)]"
                : "top-[calc(100%+8px)]"
            }`}
          >
            {IDIOMAS.map((i) => (
              <ListboxOption
                key={i.codigo}
                value={i.codigo}
                className="flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm text-ink data-[focus]:bg-brand-50 data-[selected]:font-medium data-[selected]:text-brand-700"
              >
                <Bandeira codigo={i.codigo} />
                {i.rotulo}
              </ListboxOption>
            ))}
          </ListboxOptions>
        </Transition>
      </div>
    </Listbox>
  )
}
