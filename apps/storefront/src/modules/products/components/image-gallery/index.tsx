import { HttpTypes } from "@medusajs/types"
import Image from "next/image"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
  return (
    <div className="relative flex items-start justify-center">
      <div className="flex w-full flex-col gap-y-6 small:mx-8">
        {images.map((image, index) => {
          return (
            <div
              key={image.id}
              id={image.id}
              className="relative mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-xl border border-brand-100 bg-grey-5"
            >
              {!!image.url && (
                <Image
                  src={image.url}
                  priority={index <= 2 ? true : false}
                  className="object-contain p-6"
                  alt={`Product image ${index + 1}`}
                  fill
                  sizes="(max-width: 576px) 280px, 360px"
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ImageGallery
