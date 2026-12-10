import { Metadata } from "next"

import { getBaseURL } from "@lib/util/env"
import BottomNav from "@modules/layout/components/bottom-nav"
import Footer from "@modules/layout/templates/footer"
import Nav from "@modules/layout/templates/nav"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

/**
 * Catalog layout.
 *
 * Desktop (>= 1024px): standard storefront chrome — sticky navigation at the
 * top and the footer at the end of the page.
 *
 * Phones / tablets (< 1024px): the navigation bar moves to the bottom and
 * replaces the footer, matching the mobile-first catalog experience.
 */
export default async function QrLayout(props: { children: React.ReactNode }) {
  return (
    <>
      <Nav className="hidden small:block" />
      {props.children}
      <div className="hidden small:block">
        <Footer />
      </div>
      <BottomNav />
    </>
  )
}
