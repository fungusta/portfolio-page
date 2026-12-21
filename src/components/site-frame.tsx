import type { ReactElement, ReactNode } from "react"
import { ContactSection } from "@/components/contact-section"
import { ProfileHeader } from "@/components/profile-header"

interface SiteFrameProps {
  children: ReactNode
  // The home page renders its own header, with the Short / Yap toggle beside it
  isHome?: boolean
}

// Shared chrome for every page: one narrow reading column, the photo and name on top, contact links at the foot.
export const SiteFrame = ({ children, isHome = false }: SiteFrameProps): ReactElement => (
  <div className="mx-auto flex min-h-screen max-w-xl flex-col px-6">
    {isHome ? null : (
      <header className="pt-16 sm:pt-24">
        <ProfileHeader />
      </header>
    )}
    <main className={`flex-1 pb-6 ${isHome ? "pt-16 sm:pt-24" : "pt-12"}`}>{children}</main>
    <ContactSection />
  </div>
)
