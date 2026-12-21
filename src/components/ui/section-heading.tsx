import type { ReactElement } from "react"

interface SectionHeadingProps {
  title: string
  description?: string
  // Each page's first heading is its h1
  isPageTitle?: boolean
  id?: string
  className?: string
}

// Page title (h1) or section title (h2), with an optional lede.
export const SectionHeading = ({
  title,
  description,
  isPageTitle = false,
  id,
  className = "",
}: SectionHeadingProps): ReactElement => {
  const Heading = isPageTitle ? "h1" : "h2"
  const size = isPageTitle ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"

  return (
    <div className={className}>
      <Heading id={id} className={`${size} font-bold tracking-tight text-ink`}>
        {title}
      </Heading>
      {description ? <p className="mt-2 text-lg text-ink-soft leading-relaxed">{description}</p> : null}
    </div>
  )
}
