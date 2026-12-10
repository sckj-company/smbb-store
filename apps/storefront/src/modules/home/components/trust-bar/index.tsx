import { Headphones, ShieldCheck, Truck, Wrench } from "lucide-react"

import type { HomeCopy } from "@modules/home/content"

const ICONS = [ShieldCheck, Headphones, Truck, Wrench]

export default function TrustBar({ items }: { items: HomeCopy["trust"] }) {
  return (
    <section className="border-y border-grey-10 bg-white">
      <div className="section-container grid gap-6 py-8 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
        {items.map((item, index) => {
          const Icon = ICONS[index] ?? ShieldCheck
          return (
            <div key={item.title} className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{item.title}</p>
                <p className="mt-1 text-xs leading-5 text-grey-50">
                  {item.text}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
