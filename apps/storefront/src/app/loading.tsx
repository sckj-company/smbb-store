import Image from "next/image"

export default function Loading() {
  return (
    <div
      role="status"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
    >
      <Image
        src="/logo.png"
        alt="SMBB"
        width={200}
        height={65}
        priority
        className="h-16 w-auto"
      />
      <div className="absolute inset-x-0 bottom-0 h-1 overflow-hidden bg-brand-50">
        <div className="h-full w-1/3 animate-loading-bar bg-brand-600" />
      </div>
    </div>
  )
}
