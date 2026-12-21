import type { ReactElement } from "react"
import { ProjectEntry } from "@/components/project-entry"
import { SiteFrame } from "@/components/site-frame"
import { SectionHeading } from "@/components/ui/section-heading"
import { projects } from "@/constants/projects"
import { pageMetadata } from "@/constants/site"

export const metadata = pageMetadata(
  "Projects | Peter Fung",
  "Apps Peter Fung has designed, built and shipped, from AI receipt splitting to recipe generation.",
  "/projects"
)

const ProjectsPage = (): ReactElement => (
  <SiteFrame>
    <SectionHeading title="Projects" description="Things I've designed, built and shipped." isPageTitle />
    <div className="mt-10 space-y-10">
      {projects.map((project) => (
        <ProjectEntry key={project.title} project={project} />
      ))}
    </div>
  </SiteFrame>
)

export default ProjectsPage
