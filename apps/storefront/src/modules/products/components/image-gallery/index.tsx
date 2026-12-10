"use client"

import Image from "next/image"
import { ImageOff } from "lucide-react"
import { useEffect, useState } from "react"

import { clx } from "@modules/common/components/ui"
import { HttpTypes } from "@medusajs/types"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
  const [ativo, setAtivo] = useState(0)

  useEffect(() => {
    setAtivo(0)
  }, [images])

  const atual = images[ativo] ?? images[0]

  if (!atual?.url) {
    return (
      <div className="flex aspect-square w-full items-center justify-center rounded-xl border border-brand-100 bg-[#f6f9fd] text-grey-40">
        <ImageOff size={36} aria-hidden />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-brand-100 bg-[#f6f9fd]">
        <Image
          src={atual.url}
          alt={`Product image ${ativo + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 640px"
          className="object-contain p-6 transition-transform duration-300"
        />
      </div>

      {images.length > 1 && (
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {images.map((imagem, index) => (
            <button
              key={imagem.id}
              type="button"
              onClick={() => setAtivo(index)}
              aria-label={`Product image ${index + 1}`}
              aria-pressed={index === ativo}
              className={clx(
                "relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border bg-white transition-all duration-200 focus-brand sm:h-20 sm:w-20",
                {
                  "border-brand-600 ring-2 ring-brand-100": index === ativo,
                  "border-grey-20 hover:border-brand-300": index !== ativo,
                }
              )}
            >
              {imagem.url && (
                <Image
                  src={imagem.url}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain p-1.5"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ImageGallery
