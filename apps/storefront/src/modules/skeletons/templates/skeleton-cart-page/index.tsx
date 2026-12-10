import repeat from "@lib/util/repeat"

const pulse = "animate-pulse rounded-lg bg-grey-10"

const SkeletonCartPage = () => {
  return (
    <div className="min-h-[60vh] bg-[#f7f9fc] py-8 sm:py-12" aria-busy="true">
      <div className="section-container">
        <div className="mb-8">
          <div className={`${pulse} h-3 w-16`} />
          <div className={`${pulse} mt-3 h-9 w-48`} />
          <div className={`${pulse} mt-3 h-4 w-2/3 max-w-lg`} />
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10">
          <div className="surface-card p-4 sm:p-6">
            <div className="divide-y divide-grey-10">
              {repeat(3).map((i) => (
                <div key={i} className="flex items-center gap-4 py-4">
                  <div className={`${pulse} h-16 w-16 shrink-0`} />
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className={`${pulse} h-4 w-2/3`} />
                    <div className={`${pulse} h-3 w-24`} />
                  </div>
                  <div className={`${pulse} h-5 w-20 shrink-0`} />
                </div>
              ))}
            </div>
            <div className={`${pulse} mt-6 h-4 w-40`} />
          </div>

          <div className="surface-elevated space-y-4 p-5 sm:p-6">
            <div className={`${pulse} h-5 w-32`} />
            <div className="space-y-2">
              {repeat(4).map((i) => (
                <div key={i} className="flex items-center justify-between gap-4">
                  <div className={`${pulse} h-3 w-24`} />
                  <div className={`${pulse} h-3 w-16`} />
                </div>
              ))}
            </div>
            <div className={`${pulse} h-px w-full`} />
            <div className="flex items-center justify-between gap-4">
              <div className={`${pulse} h-5 w-16`} />
              <div className={`${pulse} h-6 w-24`} />
            </div>
            <div className={`${pulse} h-11 w-full`} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SkeletonCartPage
