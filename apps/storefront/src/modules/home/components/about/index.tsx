import Image from "next/image"
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Factory,
  Home,
  Landmark,
  MapPin,
  UtensilsCrossed,
} from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import type { HomeCopy } from "@modules/home/content"

const ABOUT_IMAGE =
  "https://ik.imagekit.io/5jv1qkibx/smbb-store/varios%20extintores.jpg?tr=w-1200,h-1400,fo-auto,q-82"

const SECTOR_ICONS = [
  Briefcase,
  Building2,
  UtensilsCrossed,
  Factory,
  Home,
  Landmark,
]

export default function About({ copy }: { copy: HomeCopy["about"] }) {
  return (
    <section className="relative overflow-hidden bg-[#f7f9fc] py-20 lg:py-28">
      <div className="pointer-events-none absolute -right-40 top-10 h-[26rem] w-[26rem] rounded-full bg-brand-100/60 blur-3xl" />
      <div className="section-container relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-2 mx-auto w-full max-w-xl lg:order-1 lg:max-w-none">
          <div className="absolute -left-3 -top-3 hidden h-28 w-28 rounded-3xl border border-brand-200/70 bg-white/50 backdrop-blur lg:block" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white bg-grey-10 shadow-[0_30px_80px_-40px_rgba(9,47,100,0.5)] sm:aspect-[5/4] lg:aspect-[5/6]">
            <Image
              src={ABOUT_IMAGE}
              alt={copy.imageAlt}
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl border border-white/40 bg-white/95 p-4 shadow-xl backdrop-blur sm:inset-x-5 sm:bottom-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">
                  {copy.statValue}
                </p>
                <p className="mt-0.5 text-xs text-grey-50">{copy.statLabel}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="section-eyebrow">{copy.eyebrow}</p>
          <h2 className="section-title text-balance mt-3 max-w-xl">
            {copy.title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-grey-60">
            {copy.text}
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {copy.bullets.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-ink">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                  <Check className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <LocalizedClientLink
            href="/servicos"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition-all hover:-translate-y-0.5 hover:bg-brand-700 focus-brand"
          >
            {copy.cta}
            <ArrowRight className="h-4 w-4" />
          </LocalizedClientLink>
        </div>
      </div>
    </section>
  )
}

export function Sectors({ copy }: { copy: HomeCopy["sectors"] }) {
  return (
    <section className="border-y border-grey-10 bg-white py-12">
      <div className="section-container">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-700">
              {copy.eyebrow}
            </p>
            <h2 className="mt-2 text-lg font-semibold tracking-tight text-ink sm:text-xl">
              {copy.title}
            </h2>
          </div>
          <ul className="flex flex-wrap gap-2">
            {copy.items.map((item, index) => {
              const Icon = SECTOR_ICONS[index] ?? Briefcase
              return (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-grey-10 bg-grey-5 px-4 py-2 text-xs font-medium text-grey-70"
                >
                  <Icon className="h-3.5 w-3.5 text-brand-600" />
                  {item}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
