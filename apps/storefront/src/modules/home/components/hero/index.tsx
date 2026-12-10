import Image from "next/image"
import {
  ArrowRight,
  BadgeCheck,
  MessageCircle,
  ShieldCheck,
  Wrench,
} from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import type { HomeCopy } from "@modules/home/content"

const HERO_IMAGE =
  "https://ik.imagekit.io/5jv1qkibx/smbb-store/varios%20extintores.jpg?tr=w-1600,q-82"

export default function Hero({
  copy,
  whatsappUrl,
}: {
  copy: HomeCopy["hero"]
  whatsappUrl: string
}) {
  // In bilingual mode the strings arrive as "PT / 中文". Split the highlighted
  // title into two clean lines instead of interleaving both languages.
  const [titlePt, titleZh] = copy.title.split(" / ")
  const [highlightPt, highlightZh] = copy.titleHighlight.split(" / ")
  const bilingual = Boolean(titleZh && highlightZh)

  return (
    <section className="relative overflow-hidden bg-[#f6f9fd]">
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-40 top-4 h-[30rem] w-[30rem] rounded-full bg-brand-200/45 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-brand-100/70 blur-3xl" />

      <div className="section-container relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        <div className="animate-fade-in-top">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-white/85 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700 shadow-sm backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600" />
            </span>
            {copy.eyebrow}
          </span>

          <h1 className="text-balance mt-6 max-w-xl text-[2.55rem] font-semibold leading-[1.03] tracking-tight text-ink sm:text-5xl lg:text-[3.7rem]">
            {bilingual ? (
              <>
                {titlePt}{" "}
                <span className="relative inline-block text-brand-700">
                  {highlightPt}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 14"
                    fill="none"
                    preserveAspectRatio="none"
                    className="absolute -bottom-2 left-0 h-3 w-full text-brand-300"
                  >
                    <path
                      d="M3 10.5C48 4 96 2.5 140 5.5c33 2.2 63 4.6 97 1.5"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="mt-3 block text-[0.62em] font-medium leading-tight text-grey-60">
                  {titleZh}
                  {highlightZh}
                </span>
              </>
            ) : (
              <>
                {copy.title}{" "}
                <span className="relative inline-block text-brand-700">
                  {copy.titleHighlight}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 14"
                    fill="none"
                    preserveAspectRatio="none"
                    className="absolute -bottom-2 left-0 h-3 w-full text-brand-300"
                  >
                    <path
                      d="M3 10.5C48 4 96 2.5 140 5.5c33 2.2 63 4.6 97 1.5"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </>
            )}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-grey-60 sm:text-lg sm:leading-8">
            {copy.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LocalizedClientLink
              href="/catalogo"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 focus-brand"
            >
              {copy.primaryCta}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </LocalizedClientLink>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-grey-20 bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50 focus-brand"
            >
              <MessageCircle className="h-4 w-4 text-brand-700" />
              {copy.secondaryCta}
            </a>
          </div>

          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-grey-20 pt-6">
            {[
              [copy.stat1Value, copy.stat1Label],
              [copy.stat2Value, copy.stat2Label],
              [copy.stat3Value, copy.stat3Label],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                  {value}
                </dt>
                <dd className="mt-1 text-[11px] leading-4 text-grey-50 sm:text-xs">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="absolute -right-3 -top-3 hidden h-24 w-24 rounded-3xl border border-brand-200/60 bg-white/40 backdrop-blur lg:block" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/70 bg-grey-10 shadow-[0_35px_90px_-35px_rgba(9,47,100,0.55)] sm:aspect-square lg:aspect-[4/5]">
            <Image
              src={HERO_IMAGE}
              alt={copy.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />

            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-ink shadow-sm backdrop-blur sm:left-5 sm:top-5">
              <BadgeCheck className="h-4 w-4 text-brand-600" />
              {copy.badge}
            </div>

            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/30 bg-white/95 p-4 shadow-xl backdrop-blur sm:inset-x-5 sm:bottom-5 sm:p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                  <Wrench className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">
                    {copy.cardTitle}
                  </p>
                  <p className="mt-0.5 text-xs leading-5 text-grey-50">
                    {copy.cardText}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -left-4 top-[42%] hidden items-center gap-3 rounded-2xl border border-white/70 bg-white/95 px-4 py-3 shadow-xl backdrop-blur lg:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-ink">SMBB</p>
              <p className="text-[11px] text-grey-50">
                {copy.stat3Label}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
