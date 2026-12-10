import { convertToLocale } from "@lib/util/money"
import { formatDayRange, StorePolicies } from "@lib/util/store-policies"
import { t, type Idioma } from "@lib/i18n/dicionario"
import PageHero from "@modules/common/components/page-hero"

export const formatShippingRate = (
  rate: number,
  currencyCode: string,
  gratisLabel = "Free"
) =>
  rate === 0
    ? gratisLabel
    : convertToLocale({ amount: rate, currency_code: currencyCode })

export const PolicyPage = ({
  idioma,
  title,
  children,
}: {
  idioma: Idioma
  title: string
  children: React.ReactNode
}) => (
  <div className="min-h-screen bg-[#f7f9fc] pb-16">
    <PageHero
      eyebrow="SMBB"
      title={title}
      breadcrumbLabel={t(idioma, "navegacao_breadcrumb")}
      breadcrumbs={[
        { label: t(idioma, "inicio"), href: "/" },
        { label: title },
      ]}
    />
    <div className="section-container max-w-4xl py-8 sm:py-10">
      <article
        className="surface-card p-5 sm:p-10 lg:p-14"
        data-testid="policy-page"
      >
        <div className="prose-smbb space-y-4 text-base leading-8">
          {children}
        </div>
      </article>
    </div>
  </div>
)

export const PoliciesUnavailable = ({ idioma }: { idioma: Idioma }) => (
  <p className="text-grey-60">{t(idioma, "politicas_indisponiveis")}</p>
)

export const ShippingSummary = ({
  policies,
  currencyCode,
  idioma,
}: {
  policies: StorePolicies
  currencyCode: string
  idioma: Idioma
}) => (
  <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
    <dt className="text-grey-50">{t(idioma, "envio_taxa")}</dt>
    <dd>
      {formatShippingRate(
        policies.shippingRate,
        currencyCode,
        t(idioma, "gratis")
      )}
    </dd>
    <dt className="text-grey-50">{t(idioma, "envio_processamento")}</dt>
    <dd>
      {formatDayRange(policies.handlingDays)} {t(idioma, "envio_dias_uteis")}
    </dd>
    <dt className="text-grey-50">{t(idioma, "envio_prazo")}</dt>
    <dd>
      {formatDayRange(policies.transitDays)}{" "}
      {t(idioma, "envio_dias_uteis_apos")}
    </dd>
  </dl>
)

export const PlaceholderNotice = () => (
  <p className="text-grey-50" data-testid="policy-placeholder">
    This is placeholder content from the Medusa starter. Replace it with your
    store&apos;s own text before launch.
  </p>
)
