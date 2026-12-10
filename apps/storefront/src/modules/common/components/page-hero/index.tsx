import { ChevronRight } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

export type PageHeroCrumb = {
  label: string
  href?: string
}

type PageHeroProps = {
  eyebrow?: string
  title: string
  description?: string
  breadcrumbs?: PageHeroCrumb[]
  breadcrumbLabel?: string
  children?: React.ReactNode
}

/**
 * Cabeçalho de página partilhado: navegação estrutural, sobrancelha, título,
 * descrição e uma área livre para ações (pesquisa, estatísticas, botões).
 */
export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  breadcrumbLabel = "Breadcrumb",
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-grey-20 bg-gradient-to-b from-[#f6f9fd] via-white to-[#f7f9fc]">
      <div
        className="pointer-events-none absolute inset-0 grid-pattern opacity-70"
        aria-hidden
      />
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand-100/60 blur-3xl" />
      <div className="section-container relative py-10 sm:py-14">
        {breadcrumbs.length > 0 && (
          <nav
            aria-label={breadcrumbLabel}
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-grey-50"
          >
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1
              return (
                <span key={`${crumb.label}-${index}`} className="inline-flex items-center gap-1.5">
                  {index > 0 && (
                    <ChevronRight size={13} className="text-grey-30" aria-hidden />
                  )}
                  {crumb.href && !isLast ? (
                    <LocalizedClientLink
                      href={crumb.href}
                      className="rounded transition-colors hover:text-brand-700 focus-brand"
                    >
                      {crumb.label}
                    </LocalizedClientLink>
                  ) : (
                    <span aria-current={isLast ? "page" : undefined} className={isLast ? "text-grey-70" : undefined}>
                      {crumb.label}
                    </span>
                  )}
                </span>
              )
            })}
          </nav>
        )}

        {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}

        <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-ink text-balance sm:text-4xl lg:text-[2.9rem] lg:leading-[1.1]">
          {title}
        </h1>

        {description && (
          <p className="section-description max-w-2xl">{description}</p>
        )}

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  )
}
