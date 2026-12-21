import type { ReactElement, ReactNode } from "react"
import { ContactSection } from "@/components/contact-section"
import { SiteNav } from "@/components/site-nav"

interface SiteFrameProps {
  children: ReactNode
}

// Shared chrome for the portfolio pages: top nav and the contact block.
export const SiteFrame = ({ children }: SiteFrameProps): ReactElement => (
  <>
    <SiteNav />
    <main>{children}</main>
    <ContactSection />
  </>
)
