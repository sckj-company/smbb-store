"use client"

import { Search } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"

export default function PesquisaCatalogo({
  inicial,
  placeholder,
  rotulo,
}: {
  inicial: string
  placeholder: string
  rotulo: string
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [termo, setTermo] = useState(inicial)
  const primeiraVez = useRef(true)

  useEffect(() => {
    if (primeiraVez.current) {
      primeiraVez.current = false
      return
    }

    const timer = setTimeout(() => {
      const params = new URLSearchParams()

      const limpo = termo.trim()
      if (limpo) params.set("q", limpo)

      const query = params.toString()
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      })
    }, 250)

    return () => clearTimeout(timer)
  }, [termo, pathname, router])

  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      role="search"
      className="mb-6 flex items-center rounded-lg border border-brand-100 bg-white px-4 py-3 shadow-sm"
    >
      <Search size={20} className="mr-2 shrink-0 text-grey-40" />
      <input
        type="search"
        value={termo}
        onChange={(event) => setTermo(event.target.value)}
        placeholder={placeholder}
        aria-label={rotulo}
        autoComplete="off"
        className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-grey-40"
      />
    </form>
  )
}
