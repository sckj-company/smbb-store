const pulse = "animate-pulse rounded-lg bg-grey-10"

const SkeletonLineItem = () => {
  return (
    <div className="flex items-center gap-4 py-4">
      <div className={`${pulse} h-16 w-16 shrink-0`} />
      <div className="min-w-0 flex-1 space-y-2">
        <div className={`${pulse} h-4 w-2/3`} />
        <div className={`${pulse} h-3 w-24`} />
      </div>
      <div className={`${pulse} h-5 w-20 shrink-0`} />
    </div>
  )
}

export default SkeletonLineItem
