import { CheckCircleSolid } from "@medusajs/icons"

import { clx } from "@modules/common/components/ui"

type CheckoutStepHeaderProps = {
  step: number
  title: string
  complete?: boolean
  dimmed?: boolean
  onEdit?: () => void
  editLabel?: string
  editTestId?: string
}

const CheckoutStepHeader = ({
  step,
  title,
  complete = false,
  dimmed = false,
  onEdit,
  editLabel,
  editTestId,
}: CheckoutStepHeaderProps) => {
  return (
    <div className="mb-5 flex items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-3">
        <span
          className={clx(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
            dimmed
              ? "bg-grey-10 text-grey-40"
              : complete
                ? "bg-brand-50 text-brand-700"
                : "bg-brand-600 text-white"
          )}
          aria-hidden
        >
          {step}
        </span>
        <h2
          className={clx(
            "flex items-center gap-2 truncate text-lg font-semibold text-ink",
            dimmed && "opacity-50"
          )}
        >
          {title}
          {complete && (
            <CheckCircleSolid className="shrink-0 text-brand-600" />
          )}
        </h2>
      </div>

      {onEdit && (
        <button
          type="button"
          onClick={onEdit}
          className="focus-brand inline-flex min-h-9 shrink-0 items-center rounded-lg border border-grey-20 px-3 text-sm font-medium text-brand-700 transition-colors hover:border-brand-200 hover:bg-brand-50"
          data-testid={editTestId}
        >
          {editLabel}
        </button>
      )}
    </div>
  )
}

export default CheckoutStepHeader
