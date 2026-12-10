const pulse = "animate-pulse rounded-lg bg-grey-10"

export default function Loading() {
  return (
    <div className="page-shell" aria-busy="true" aria-live="polite">
      <div className="content-container">
        <div className="mx-auto mb-6 max-w-6xl">
          <div className={`${pulse} h-3 w-16`} />
          <div className={`${pulse} mt-3 h-8 w-40`} />
        </div>

        <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-grey-20 bg-white shadow-sm">
          <div className="grid grid-cols-1 small:grid-cols-[240px_minmax(0,1fr)]">
            <div className="hidden flex-col gap-3 border-r border-grey-20 bg-grey-5 p-7 small:flex">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={`${pulse} h-10 w-full`} />
              ))}
            </div>
            <div className="flex flex-col gap-4 p-5 sm:p-8">
              <div className={`${pulse} h-6 w-48`} />
              <div className={`${pulse} h-4 w-2/3`} />
              <div className="mt-4 grid grid-cols-1 gap-4 xsmall:grid-cols-2">
                <div className={`${pulse} h-24 w-full`} />
                <div className={`${pulse} h-24 w-full`} />
              </div>
              <div className={`${pulse} mt-4 h-40 w-full`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
