import type { ReactElement } from "react"
import Link from "next/link"
import { PostList } from "@/components/post-list"
import { ProfileImageCarousel } from "@/components/profile-image-carousel"
import { RotatingTitle } from "@/components/rotating-title"
import { SiteFrame } from "@/components/site-frame"
import { SectionHeading } from "@/components/ui/section-heading"
import { trackClick } from "@/constants/analytics"
import { TEXT_LINK } from "@/constants/styles"
import { getAllPosts } from "@/lib/posts"

// The hero's rotating role; the first word is shown on load, so keep the job title first
const heroRoles = ["Software Engineer", "AI Native", "Problem Solver", "Tinkerer", "Fan of good UIs"]

const exploreLinks = [
  { href: "/projects", title: "Projects", blurb: "Things I've designed, built and shipped." },
  { href: "/experience", title: "Experience", blurb: "Where I've worked and what I did there." },
]

// How many recent posts the home page lists before linking to the rest
const HOME_POST_COUNT = 3

const HomePage = (): ReactElement => {
  const posts = getAllPosts()

  return (
    <SiteFrame>
      <section aria-label="Introduction">
        <div className="relative h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full">
          <ProfileImageCarousel
            images={["images/headshot.jpg", "images/mountains.jpg", "images/casualshot.jpg", "images/drone.jpeg"]}
            interval={3000}
            alt="Peter Fung profile photo"
          />
        </div>

        <h1 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-ink">Peter Fung</h1>
        <p className="mt-1 text-lg sm:text-xl font-semibold text-secondary">
          <RotatingTitle words={heroRoles} />
        </p>
        <p className="mt-4 text-lg text-ink-soft leading-relaxed">I love to build fun and interesting apps.</p>

        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/projects" className={TEXT_LINK} tabIndex={0}>
            See my work
          </Link>
          <a
            href="/PeterJosephFungYuRen_Resume.pdf"
            download
            className={TEXT_LINK}
            aria-label="Download resume"
            tabIndex={0}
            {...trackClick("resume-download", { location: "hero" })}
          >
            Download resume
          </a>
        </p>
      </section>

      <section aria-labelledby="about-heading" className="mt-14 sm:mt-16">
        <SectionHeading id="about-heading" title="About me" />
        <p className="mt-3 text-ink-soft leading-relaxed">
          I&apos;m very interested in how to improve applications to help users use them, understand them and enjoy them more.
        </p>

        <h3 className="mt-8 text-lg font-bold text-ink">Software engineering</h3>
        <p className="mt-2 text-ink-soft leading-relaxed">
          Experienced in production-level applications, implementing platforms, features and AI agent integrations.
          Focusing on end-to-end implementations, from requirements to production deployment.
        </p>

        <h3 className="mt-6 text-lg font-bold text-ink">AI native</h3>
        <p className="mt-2 text-ink-soft leading-relaxed">
          I use AI in my daily life, from handling my life and tasks to my work. I have developed workflows to better
          communicate with AI and work side by side with it to be more effective.
        </p>
        <p className="mt-3 text-ink-soft leading-relaxed">
          I&apos;m always trying out new AI tools and keeping the ones that earn a place in my workflow.
        </p>
      </section>

      {posts.length > 0 ? (
        <section aria-labelledby="writing-heading" className="mt-14 sm:mt-16">
          <SectionHeading id="writing-heading" title="Writing" />
          <PostList posts={posts.slice(0, HOME_POST_COUNT)} className="mt-5" />
          {posts.length > HOME_POST_COUNT ? (
            <p className="mt-6">
              <Link href="/blog" className={TEXT_LINK} tabIndex={0}>
                All posts
              </Link>
            </p>
          ) : null}
        </section>
      ) : null}

      <section aria-labelledby="more-heading" className="mt-14 sm:mt-16">
        <SectionHeading id="more-heading" title="More on this site" />
        <ul className="mt-3 space-y-2">
          {exploreLinks.map(({ href, title, blurb }) => (
            <li key={href} className="text-ink-soft leading-relaxed">
              <Link href={href} className={`font-semibold ${TEXT_LINK}`} tabIndex={0}>
                {title}
              </Link>
              {" "}
              — {blurb}
            </li>
          ))}
        </ul>
      </section>
    </SiteFrame>
  )
}

export default HomePage
