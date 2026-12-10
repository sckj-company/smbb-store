import { ArrowRight, Check, Store, Wrench } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import type { HomeCopy } from "@modules/home/content"

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-3 text-sm">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100">
            <Check className="h-3 w-3" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function Services({ copy }: { copy: HomeCopy["services"] }) {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="section-container">
        <div className="max-w-3xl">
          <p className="section-eyebrow">{copy.eyebrow}</p>
          <h2 className="section-title text-balance mt-3">{copy.title}</h2>
          <p className="section-description">{copy.description}</p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="group relative overflow-hidden rounded-3xl border border-grey-10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl sm:p-9">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-50 transition-transform duration-500 group-hover:scale-110" />
            <div className="relative">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <Store className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
                {copy.saleTitle}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-grey-60">
                {copy.saleText}
              </p>
              <div className="text-ink">
                <BulletList items={copy.saleBullets} />
              </div>
              <LocalizedClientLink
                href="/store"
                className="mt-7 inline-flex items-center gap-2 rounded-xl border border-grey-20 bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand-200 hover:bg-brand-50 focus-brand"
              >
                {copy.saleCta}
                <ArrowRight className="h-4 w-4 text-brand-700" />
              </LocalizedClientLink>
            </div>
          </article>

          <article className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 p-7 text-white shadow-xl shadow-brand-900/20 transition-all duration-300 hover:-translate-y-1 sm:p-9">
            <div className="grid-pattern-light pointer-events-none absolute inset-0 opacity-40" />
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-400/25 blur-2xl transition-transform duration-500 group-hover:scale-110" />
            <div className="relative">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20">
                <Wrench className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                {copy.maintenanceTitle}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-brand-100/90">
                {copy.maintenanceText}
              </p>
              <ul className="mt-6 space-y-3">
                {copy.maintenanceBullets.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25">
                      <Check className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <LocalizedClientLink
                href="/servicos/manutencao"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-800 transition-colors hover:bg-brand-50 focus-brand"
              >
                {copy.maintenanceCta}
                <ArrowRight className="h-4 w-4" />
              </LocalizedClientLink>
            </div>
          </article>
        </div>

        <div className="mt-6 rounded-3xl border border-grey-10 bg-[#f7f9fc] p-6 sm:p-9">
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-grey-50">
            {copy.processTitle}
          </h3>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {copy.steps.map((step, index) => (
              <li key={step.title} className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white shadow-md shadow-brand-600/25">
                    {index + 1}
                  </span>
                  <h4 className="text-base font-semibold text-ink">
                    {step.title}
                  </h4>
                </div>
                <p className="mt-3 text-sm leading-6 text-grey-50">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
