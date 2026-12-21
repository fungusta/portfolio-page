import type { ReactElement } from "react"
import { ExperienceList } from "@/components/experience-list"
import { SiteFrame } from "@/components/site-frame"
import { SectionHeading } from "@/components/ui/section-heading"
import { pageMetadata } from "@/constants/site"

export const metadata = pageMetadata(
  "Experience | Peter Fung",
  "Where Peter Fung has worked, from game studio internships to AI engineering at NCS and now Singpass at GovTech.",
  "/experience"
)

const ExperiencePage = (): ReactElement => (
  <SiteFrame>
    <SectionHeading title="Where I've worked" isPageTitle className="mb-10" />
    <ExperienceList />
  </SiteFrame>
)

export default ExperiencePage
