import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react"

import type { HomeCopy } from "@modules/home/content"

export default function ContactCta({
  copy,
  whatsappUrl,
  phone,
  address,
  hours,
}: {
  copy: HomeCopy["contact"]
  whatsappUrl: string
  phone: string
  address: string
  hours: string
}) {
  const tel = phone.replace(/[^\d+]/g, "")
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    address.replace(/\n/g, ", ")
  )}`

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="section-container">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-white shadow-2xl shadow-ink/20 sm:px-10 lg:px-14 lg:py-16">
          <div className="grid-pattern-light pointer-events-none absolute inset-0 opacity-30" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-300">
                {copy.eyebrow}
              </p>
              <h2 className="text-balance mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {copy.title}
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-white/70 sm:text-base">
                {copy.text}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`tel:${tel}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-brand-50 focus-brand"
                >
                  <Phone className="h-4 w-4 text-brand-700" />
                  {copy.call}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-[#062B16] transition-all hover:-translate-y-0.5 hover:bg-[#1FBE5A] focus-brand"
                >
                  <MessageCircle className="h-4 w-4" />
                  {copy.whatsapp}
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur sm:p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-300 ring-1 ring-white/10">
                  <MapPin className="h-[18px] w-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
                    {copy.addressLabel}
                  </p>
                  <p className="mt-1 whitespace-pre-line text-sm leading-6 text-white/85">
                    {address}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-4 border-t border-white/10 pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-300 ring-1 ring-white/10">
                  <Clock className="h-[18px] w-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
                    {copy.hoursLabel}
                  </p>
                  <p className="mt-1 whitespace-pre-line text-sm leading-6 text-white/85">
                    {hours}
                  </p>
                </div>
              </div>

              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 transition-colors hover:text-white"
              >
                {copy.map}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
