"use client"

import { useEffect, useState } from "react"

export function useActiveCategory(categoryIds: string[]) {
  const [activeId, setActiveId] = useState(categoryIds[0] || "")

  useEffect(() => {
    const handleScroll = () => {
      // Procura qual a secção que está mais perto do topo (offset de 150px)
      let currentActive = activeId
      for (const id of categoryIds) {
        const element = document.getElementById(`category-${id}`)
        if (element) {
          const rect = element.getBoundingClientRect()
          // Se o topo da secção passou do topo do ecrã (com uma margem)
          if (rect.top <= 200) {
            currentActive = id
          }
        }
      }
      setActiveId(currentActive)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [categoryIds, activeId])

  return activeId
}
