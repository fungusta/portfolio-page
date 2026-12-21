import type { ReactElement, ReactNode } from "react"
import { ContactSection } from "@/components/contact-section"
import { HomeLink } from "@/components/home-link"

interface SiteFrameProps {
  children: ReactNode
  // The home page is the index itself, so it leaves out the link back to it
  isHome?: boolean
}

// Shared chrome for every page: one narrow reading column, a link home on inner pages, contact links at the foot.
export const SiteFrame = ({ children, isHome = false }: SiteFrameProps): ReactElement => (
  <div className="mx-auto flex min-h-screen max-w-xl flex-col px-6">
    {isHome ? null : <HomeLink />}
    <main className={`flex-1 ${isHome ? "pt-16 pb-6 sm:pt-24" : "pt-8 pb-6"}`}>{children}</main>
    <ContactSection />
  </div>
)
