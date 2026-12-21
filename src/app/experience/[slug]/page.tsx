import type { ReactElement } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ExperienceEntry } from "@/components/experience-entry"
import { SiteFrame } from "@/components/site-frame"
import { pageMetadata } from "@/constants/site"
import { workExperiences } from "@/constants/work-experience"

interface ExperiencePageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export const generateStaticParams = (): { slug: string }[] => workExperiences.map((job) => ({ slug: job.slug }))

const findJob = (slug: string) => workExperiences.find((job) => job.slug === slug)

export const generateMetadata = async ({ params }: ExperiencePageProps): Promise<Metadata> => {
  const job = findJob((await params).slug)
  if (!job) return {}
  return pageMetadata(`${job.role} at ${job.company} | Peter Fung`, job.description, `/experience/${job.slug}`)
}

// Each role has its own page, linked straight from its row on the home page.
const ExperiencePage = async ({ params }: ExperiencePageProps): Promise<ReactElement> => {
  const job = findJob((await params).slug)
  if (!job) notFound()

  return (
    <SiteFrame>
      <ExperienceEntry job={job} />
    </SiteFrame>
  )
}

export default ExperiencePage
