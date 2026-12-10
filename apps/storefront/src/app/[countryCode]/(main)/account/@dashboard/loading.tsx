const pulse = "animate-pulse rounded-lg bg-grey-10"

export default function Loading() {
  return (
    <div className="flex w-full flex-col gap-5" aria-busy="true" aria-live="polite">
      <div className={`${pulse} h-6 w-48`} />
      <div className={`${pulse} h-4 w-2/3 max-w-md`} />
      <div className="mt-2 grid grid-cols-1 gap-4 xsmall:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`${pulse} h-24 w-full`} />
        ))}
      </div>
      <div className={`${pulse} mt-2 h-56 w-full`} />
    </div>
  )
}
