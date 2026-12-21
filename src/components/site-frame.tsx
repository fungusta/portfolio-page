import type { ReactElement, ReactNode } from "react"
import { ContactSection } from "@/components/contact-section"
import { SiteNav } from "@/components/site-nav"
import { getAllPosts } from "@/lib/posts"

interface SiteFrameProps {
  children: ReactNode
  // The home page is its own index, so it leaves the header out
  showNav?: boolean
}

// Shared chrome for every page: one narrow reading column, the header on top and contact links at the foot.
export const SiteFrame = ({ children, showNav = true }: SiteFrameProps): ReactElement => (
  <div className="mx-auto flex min-h-screen max-w-xl flex-col px-6">
    {showNav ? <SiteNav hasPosts={getAllPosts().length > 0} /> : null}
    <main className={`flex-1 ${showNav ? "py-10 sm:py-14" : "pt-16 pb-6 sm:pt-24"}`}>{children}</main>
    <ContactSection />
  </div>
)
