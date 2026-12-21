import type { ReactElement, ReactNode } from "react"
import { ContactSection } from "@/components/contact-section"
import { SiteNav } from "@/components/site-nav"
import { getAllPosts } from "@/lib/posts"

interface SiteFrameProps {
  children: ReactNode
}

// Shared chrome for every page: one narrow reading column with the header on top and contact at the foot.
export const SiteFrame = ({ children }: SiteFrameProps): ReactElement => (
  <div className="mx-auto flex min-h-screen max-w-2xl flex-col px-5 sm:px-6 sm:text-[1.0625rem]">
    <SiteNav hasPosts={getAllPosts().length > 0} />
    <main className="flex-1 py-10 sm:py-14">{children}</main>
    <ContactSection />
  </div>
)
