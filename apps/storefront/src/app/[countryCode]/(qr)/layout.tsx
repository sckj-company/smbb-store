import { Metadata } from "next"

import { getBaseURL } from "@lib/util/env"
import BottomNav from "@modules/layout/components/bottom-nav"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

export default async function QrLayout(props: { children: React.ReactNode }) {
  return (
    <>
      {props.children}
      <BottomNav />
    </>
  )
}
