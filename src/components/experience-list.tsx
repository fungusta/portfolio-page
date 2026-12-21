import type { ReactElement } from "react"
import Image from "next/image"
import { trackClick } from "@/constants/analytics"
import { ENTRY_DIVIDER } from "@/constants/styles"
import { workExperiences, type WorkExperience } from "@/constants/work-experience"

const RoleEntry = ({ job }: { job: WorkExperience }): ReactElement => (
  <li className={ENTRY_DIVIDER}>
    <div className="flex items-start gap-4">
      {/* One percentage radius for every logo; it clips the corners some PNGs ship with, so all tiles match */}
      <span className="relative mt-1 h-10 w-10 shrink-0 overflow-hidden rounded-[25%] border border-ink/10">
        <Image src={`/${job.logo}`} alt="" fill sizes="40px" className="object-cover" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-ink">{job.role}</h2>
          <p className="font-sans text-sm text-ink-faint">{job.duration}</p>
        </div>
        <a
          href={job.link}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm text-ink-soft underline-offset-4 hover:text-secondary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40"
          aria-label={`${job.company} (opens in a new tab)`}
          tabIndex={0}
          {...trackClick("company-click", { company: job.company })}
        >
          {job.company}
        </a>
      </div>
    </div>

    <p className="mt-4 text-ink-soft leading-relaxed">{job.description}</p>
    {job.achievements.length > 0 && (
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-soft leading-relaxed marker:text-ink-faint">
        {job.achievements.map((achievement) => (
          <li key={achievement}>{achievement}</li>
        ))}
      </ul>
    )}
    {job.techStack.length > 0 && (
      <p className="mt-3 font-sans text-sm text-ink-faint">
        <span className="sr-only">Worked with: </span>
        {job.techStack.map((item) => item.name).join(" · ")}
      </p>
    )}
  </li>
)

// Every role, newest first, as a plain chronological list.
export const ExperienceList = (): ReactElement => (
  <ol className="space-y-10">
    {workExperiences.map((job) => (
      <RoleEntry key={job.company} job={job} />
    ))}
  </ol>
)
