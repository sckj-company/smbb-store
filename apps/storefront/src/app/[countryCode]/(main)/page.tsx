import { Metadata } from "next"

import { listCategories } from "@lib/data/categories"
import { listProducts } from "@lib/data/products"
import { getIdioma } from "@lib/i18n/idioma"
import { t } from "@lib/i18n/dicionario"
import { getProductPrice } from "@lib/util/get-product-price"
import { toJsonLd } from "@lib/util/product-structured-data"
import { getSiteOrigin, STORE_NAME } from "@lib/util/site"
import type { HttpTypes } from "@medusajs/types"

import About, { Sectors } from "@modules/home/components/about"
import Categories, {
  type CategoryCard,
} from "@modules/home/components/categories"
import ContactCta from "@modules/home/components/contact-cta"
import Hero from "@modules/home/components/hero"
import ProductShowcase, {
  type ShowcaseProduct,
} from "@modules/home/components/product-showcase"
import Services from "@modules/home/components/services"
import TrustBar from "@modules/home/components/trust-bar"
import { getHomeCopy } from "@modules/home/content"

const HERO_IMAGE =
  "https://ik.imagekit.io/5jv1qkibx/smbb-store/varios%20extintores.jpg"

const PRODUCT_FIELDS =
  "id,title,handle,thumbnail,*images,*categories,*variants.calculated_price"

export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const { countryCode } = await props.params
  const [idioma, origin] = await Promise.all([getIdioma(), getSiteOrigin()])
  const copy = getHomeCopy(idioma)
  const url = `${origin}/${countryCode}`

  return {
    title: copy.meta.title,
    description: copy.meta.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: copy.meta.title,
      description: copy.meta.description,
      url,
      siteName: STORE_NAME,
      type: "website",
    },
  }
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  const [idioma, origin] = await Promise.all([getIdioma(), getSiteOrigin()])
  const copy = getHomeCopy(idioma)
  const phone = t(idioma, "telefone_smbb")
  const address = t(idioma, "endereco_smbb")
  const hours = t(idioma, "horario_smbb")
  const whatsappUrl = `https://wa.me/244951116116?text=${encodeURIComponent(
    copy.contact.whatsappMessage
  )}`

  const [products, categories] = await Promise.all([
    listProducts({
      countryCode,
      queryParams: {
        limit: 12,
        fields: PRODUCT_FIELDS,
      },
    })
      .then(({ response }) => response.products)
      .catch(() => [] as HttpTypes.StoreProduct[]),
    listCategories({
      fields: "id,name,handle,parent_category_id,rank",
      limit: 50,
    }).catch(() => [] as HttpTypes.StoreProductCategory[]),
  ])

  const categoryImage = new Map<string, string>()
  for (const product of products) {
    const image = product.thumbnail || product.images?.[0]?.url
    if (!image) continue
    for (const category of product.categories ?? []) {
      if (category.handle && !categoryImage.has(category.handle)) {
        categoryImage.set(category.handle, image)
      }
    }
  }

  const categoryRank = new Map<string | null, number>()
  categories.forEach((category, index) => {
    categoryRank.set(category.handle, category.rank ?? index)
  })

  const categoryItems: CategoryCard[] = [...copy.categories.items]
    .sort(
      (a, b) =>
        (categoryRank.get(a.handle) ?? 99) - (categoryRank.get(b.handle) ?? 99)
    )
    .map((item) => ({
      ...item,
      image: categoryImage.get(item.handle) ?? HERO_IMAGE,
    }))

  const showcaseProducts: ShowcaseProduct[] = products
    .slice(0, 4)
    .map((product) => {
      const categoryHandle = product.categories?.[0]?.handle
      const categoryCopy = copy.categories.items.find(
        (item) => item.handle === categoryHandle
      )
      const price = getProductPrice({ product }).cheapestPrice
        ?.calculated_price

      return {
        id: product.id as string,
        title: product.title ?? "",
        handle: product.handle ?? (product.id as string),
        image: product.thumbnail || product.images?.[0]?.url || HERO_IMAGE,
        price: price ?? null,
        category:
          categoryCopy?.name ?? product.categories?.[0]?.name ?? null,
      }
    })

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Store",
      name: STORE_NAME,
      url: `${origin}/${countryCode}`,
      image: HERO_IMAGE,
      telephone: phone,
      description: copy.meta.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Cidade do Século, Bloco K2-12-1",
        addressLocality: "Luanda",
        addressCountry: "AO",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
          ],
          opens: "07:00",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday", "Sunday"],
          opens: "07:00",
          closes: "12:00",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: STORE_NAME,
      url: `${origin}/${countryCode}`,
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${origin}/${countryCode}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(structuredData) }}
      />

      <Hero copy={copy.hero} whatsappUrl={whatsappUrl} />
      <TrustBar items={copy.trust} />
      <Categories copy={copy.categories} items={categoryItems} />
      <ProductShowcase
        copy={copy.products}
        products={showcaseProducts}
        fallbackPrice={t(idioma, "sob_consulta")}
      />
      <Services copy={copy.services} />
      <About copy={copy.about} />
      <Sectors copy={copy.sectors} />
      <ContactCta
        copy={copy.contact}
        whatsappUrl={whatsappUrl}
        phone={phone}
        address={address}
        hours={hours}
      />
    </>
  )
}
