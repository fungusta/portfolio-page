import type { ReactElement } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ProjectEntry } from "@/components/project-entry"
import { SiteFrame } from "@/components/site-frame"
import { projects } from "@/constants/projects"
import { pageMetadata } from "@/constants/site"

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export const generateStaticParams = (): { slug: string }[] => projects.map((project) => ({ slug: project.slug }))

const findProject = (slug: string) => projects.find((project) => project.slug === slug)

export const generateMetadata = async ({ params }: ProjectPageProps): Promise<Metadata> => {
  const project = findProject((await params).slug)
  if (!project) return {}
  return pageMetadata(`${project.title} | Peter Fung`, project.summary, `/projects/${project.slug}`)
}

// Each project has its own page, linked straight from its row on the home page.
const ProjectPage = async ({ params }: ProjectPageProps): Promise<ReactElement> => {
  const project = findProject((await params).slug)
  if (!project) notFound()

  return (
    <SiteFrame>
      <ProjectEntry project={project} />
    </SiteFrame>
  )
}

export default ProjectPage
