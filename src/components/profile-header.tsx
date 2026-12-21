import type { ReactElement } from "react"
import Image from "next/image"
import Link from "next/link"

interface ProfileHeaderProps {
  // On the home page the name is the page's h1; elsewhere the whole block links back home
  isHome?: boolean
}

const FOCUS_RING = "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30"

// Photo, name and role: the same block tops every page, so moving between pages feels like one place.
export const ProfileHeader = ({ isHome = false }: ProfileHeaderProps): ReactElement => {
  const photo = (
    <Image
      src="/images/headshot-avatar.jpg"
      alt={isHome ? "Peter Fung" : ""}
      width={56}
      height={56}
      priority
      className="size-14 shrink-0 rounded-full"
    />
  )
  const role = <p className="text-ink-faint">Software Engineer, Singapore</p>

  if (isHome) {
    return (
      <div className="flex items-start gap-4">
        {photo}
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-ink">Peter Fung</h1>
          {role}
        </div>
      </div>
    )
  }

  return (
    <Link
      href="/"
      className={`group flex w-fit items-start gap-4 ${FOCUS_RING}`}
      aria-label="Peter Fung, back to the home page"
      tabIndex={0}
    >
      {photo}
      <div>
        <p className="text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-ink-soft">
          Peter Fung
        </p>
        {role}
      </div>
    </Link>
  )
}
