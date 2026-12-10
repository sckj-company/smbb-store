const pulse = "animate-pulse rounded-lg bg-grey-10"

const SkeletonOrderConfirmed = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f7f9fc] py-8 sm:py-12" aria-busy="true">
      <div className="section-container flex w-full max-w-4xl flex-col gap-6">
        <div className="surface-card space-y-6 p-5 sm:p-8">
          <div className="flex flex-col items-center gap-4 border-b border-grey-10 pb-6">
            <div className={`${pulse} h-16 w-16 rounded-full`} />
            <div className={`${pulse} h-7 w-48`} />
            <div className={`${pulse} h-4 w-64 max-w-full`} />
          </div>

          <div className="space-y-3">
            <div className={`${pulse} h-4 w-full`} />
            <div className="grid gap-3 xsmall:grid-cols-2">
              <div className={`${pulse} h-16 w-full`} />
              <div className={`${pulse} h-16 w-full`} />
            </div>
          </div>

          <div className="space-y-4">
            <div className={`${pulse} h-5 w-40`} />
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-4">
                <div className={`${pulse} h-16 w-16 shrink-0`} />
                <div className="flex-1 space-y-2">
                  <div className={`${pulse} h-4 w-2/3`} />
                  <div className={`${pulse} h-3 w-24`} />
                </div>
                <div className={`${pulse} h-4 w-16 shrink-0`} />
              </div>
            ))}
          </div>

          <div className="space-y-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between gap-4">
                <div className={`${pulse} h-3 w-24`} />
                <div className={`${pulse} h-3 w-16`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SkeletonOrderConfirmed
