import type { ReactElement } from "react"
import Image from "next/image"
import Link from "next/link"
import { LengthToggle, LengthView } from "@/components/length-view"
import { SiteFrame } from "@/components/site-frame"
import { LeaderRow } from "@/components/ui/leader-row"
import { trackClick } from "@/constants/analytics"
import { projects, type Project } from "@/constants/projects"
import { LONG_ONLY, MORE_LINK, SHORT_ONLY, TEXT_LINK } from "@/constants/styles"
import { workExperiences } from "@/constants/work-experience"
import { formatYearSpan } from "@/lib/format"
import { formatPostDate, getAllPosts } from "@/lib/posts"

// "Cyber Security Agency of Singapore (CSA)" -> "CSA", so long names stay on one line in the index
const shortCompany = (company: string): string => company.match(/\(([^)]+)\)$/)?.[1] ?? company

// How many recent posts the home page lists before linking to the rest
const HOME_POST_COUNT = 5

// The short version of the page lists only these; Yap lists everything
const SHORT_COMPANIES = new Set(["GovTech Singapore", "NCS"])
const SHORT_PROJECTS = new Set(["PayMeLah", "Cat Type"])

// The link a project's name opens: the live app if there is one, else the App Store, else the code
const primaryLink = (project: Project): { href: string; kind: string } | null => {
  if (project.liveLink) return { href: project.liveLink, kind: "live" }
  if (project.appStoreLink) return { href: project.appStoreLink, kind: "app-store" }
  if (project.codeLink) return { href: project.codeLink, kind: "code" }
  return null
}

// The home page is the whole site at a glance: intro, then one-line indexes of writing, work and projects,
// each linking on to its full page. The lists carry no visible titles; their headings are for screen readers.
// A Short / Yap toggle switches between a brief page (current roles and top projects only) and one with the
// fuller bio, every role and project, and a line of detail per row.
const HomePage = (): ReactElement => {
  const posts = getAllPosts()

  return (
    <SiteFrame showNav={false}>
      <LengthView>
        <section aria-label="Introduction">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Image
                src="/images/headshot-avatar.jpg"
                alt="Peter Fung"
                width={56}
                height={56}
                priority
                className="size-14 shrink-0 rounded-full"
              />
              <div>
                <h1 className="text-xl font-semibold tracking-tight text-ink">Peter Fung</h1>
                <p className="text-ink-faint">Software Engineer, Singapore</p>
              </div>
            </div>
            <LengthToggle />
          </div>
          <p className="mt-6 text-ink leading-relaxed">
            Hi, I&apos;m Peter Fung, a software engineer on the Singpass team at GovTech.
          </p>
          <p className="mt-4 text-ink leading-relaxed">
            I want to build applications that solve pain points in people&apos;s lives, and that is why I am trying to
            experience more of life, so I can understand what can be improved.
          </p>
          <p className="mt-4 text-ink leading-relaxed">
            This page is where I will write my thoughts about software, or life in general.
          </p>
          <div className={LONG_ONLY}>
            <p className="mt-4 text-ink leading-relaxed">
              Still learning how to write engaging posts, so this is where I will train that. We don&apos;t want AI to
              take over everything yet.
            </p>
            <p className="mt-4 text-ink leading-relaxed">
              I was born in Toronto, Canada, as the youngest of 5 children, but I have lived in Singapore for most of
              my life. I would say that I have been very fortunate to have grown up with people around me who care
              deeply for me, and in an environment that encouraged me to grow into the person I am today.
            </p>
            <p className="mt-4 text-ink leading-relaxed">
              In my earlier years, I grew up in the ACS bubble, with that narrow view where you only see the world
              from your privilege. But as I grew up and was exposed to different world views, I learnt that the world
              itself is quite a sad place, and I want to do what I can to make it better.
            </p>
            <p className="mt-4 text-ink leading-relaxed">
              University was the place that changed me the most. It challenged who I thought I was and who I wanted
              to become. I always saw myself as academically inclined, but the bell curve told me otherwise. So
              nowadays I try to be more all-rounded: yes, being technical is important, but my communication has to
              be top tier too, and I still carry that with me today.
            </p>
            <p className="mt-4 text-ink leading-relaxed">
              Now I am working to make a meaningful impact on people&apos;s lives, at Singpass and with my side
              projects. I really hope that can be the case for both, so that I can make my mark on this world.
            </p>
          </div>
        </section>

        {posts.length > 0 ? (
          <section aria-labelledby="writing-heading" className="mt-12">
            <h2 id="writing-heading" className="sr-only">
              Writing
            </h2>
            <ul>
              {posts.slice(0, HOME_POST_COUNT).map((post) => (
                <LeaderRow
                  key={post.slug}
                  aside={<time dateTime={post.date}>{formatPostDate(post.date)}</time>}
                  longNote={post.description}
                >
                  <Link href={`/blog/${post.slug}`} className={TEXT_LINK} tabIndex={0}>
                    {post.title}
                  </Link>
                </LeaderRow>
              ))}
            </ul>
            <p className="mt-2">
              <Link href="/blog" className={MORE_LINK} tabIndex={0}>
                All posts →
              </Link>
            </p>
          </section>
        ) : null}

        <section aria-labelledby="work-heading" className="mt-12">
          <h2 id="work-heading" className="sr-only">
            Work
          </h2>
          <ul>
            {workExperiences.map((job) => (
              <LeaderRow
                key={job.company}
                detail={shortCompany(job.company)}
                aside={formatYearSpan(job.duration)}
                longNote={job.description}
                isLongOnly={!SHORT_COMPANIES.has(job.company)}
              >
                <span className="text-ink">{job.role}</span>
              </LeaderRow>
            ))}
          </ul>
          <p className="mt-2">
            <Link href="/experience" className={MORE_LINK} tabIndex={0}>
              Full experience →
            </Link>
          </p>
        </section>

        <section aria-labelledby="projects-heading" className="mt-12">
          <h2 id="projects-heading" className="sr-only">
            Projects
          </h2>
          <ul>
            {projects.map((project) => {
              const link = primaryLink(project)

              return (
                <LeaderRow
                  key={project.title}
                  detail={project.tagline}
                  detailClassName={SHORT_ONLY}
                  aside={link ? <span aria-hidden="true">↗</span> : null}
                  longNote={project.summary}
                  isLongOnly={!SHORT_PROJECTS.has(project.title)}
                >
                  {link ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={TEXT_LINK}
                      aria-label={`${project.title} (opens in a new tab)`}
                      tabIndex={0}
                      {...trackClick("project-click", { project: project.title, link: link.kind })}
                    >
                      {project.title}
                    </a>
                  ) : (
                    <span className="text-ink">{project.title}</span>
                  )}
                </LeaderRow>
              )
            })}
          </ul>
          <p className="mt-2">
            <Link href="/projects" className={MORE_LINK} tabIndex={0}>
              All projects →
            </Link>
          </p>
        </section>
      </LengthView>
    </SiteFrame>
  )
}

export default HomePage
