import type { ReactElement } from "react"
import Image from "next/image"
import { trackClick } from "@/constants/analytics"
import type { Project } from "@/constants/projects"
import { ENTRY_DIVIDER, TEXT_LINK } from "@/constants/styles"

interface ProjectEntryProps {
  project: Project
}

// One project as a post-style entry: screenshot, write-up, stack and links.
export const ProjectEntry = ({ project }: ProjectEntryProps): ReactElement => {
  const links = [
    { href: project.liveLink, label: "Try me out!", kind: "live" },
    { href: project.appStoreLink, label: "App Store", kind: "app-store" },
    { href: project.codeLink, label: "View code", kind: "code" },
  ].filter((link): link is { href: string; label: string; kind: string } => Boolean(link.href))

  return (
    <article className={ENTRY_DIVIDER}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-ink/10">
        <Image
          src={`/${project.preview}`}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(min-width: 672px) 640px, 100vw"
          className="object-cover object-top"
        />
      </div>

      <h2 className="mt-5 text-lg sm:text-xl font-semibold tracking-tight text-ink">{project.title}</h2>
      <p className="mt-2 text-ink-soft leading-relaxed">{project.summary}</p>
      {project.note ? <p className="mt-3 text-ink-soft leading-relaxed">{project.note}</p> : null}

      <p className="mt-3 font-sans text-sm text-ink-faint">
        <span className="sr-only">Built with: </span>
        {project.stack.map((item) => item.name).join(" · ")}
      </p>

      {links.length > 0 ? (
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {links.map(({ href, label, kind }) => (
            <a
              key={kind}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={TEXT_LINK}
              aria-label={`${label}: ${project.title} (opens in a new tab)`}
              tabIndex={0}
              {...trackClick("project-click", { project: project.title, link: kind })}
            >
              {label}
            </a>
          ))}
        </p>
      ) : (
        <p className="mt-4 font-sans text-sm text-ink-faint">{project.status ?? "Currently unavailable"}</p>
      )}
    </article>
  )
}
