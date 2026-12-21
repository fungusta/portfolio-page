import type { ReactElement } from "react"

interface SectionHeadingProps {
  title: string
  description?: string
  // Each page's first heading is its h1
  isPageTitle?: boolean
  id?: string
  className?: string
}

// Page title (h1) or section title (h2), with an optional lede. Headings are body-sized and set apart by
// weight and space alone, as the owner prefers.
export const SectionHeading = ({
  title,
  description,
  isPageTitle = false,
  id,
  className = "",
}: SectionHeadingProps): ReactElement => {
  const Heading = isPageTitle ? "h1" : "h2"

  return (
    <div className={className}>
      <Heading id={id} className="font-semibold text-ink">
        {title}
      </Heading>
      {description ? <p className="mt-2 text-ink-faint leading-relaxed">{description}</p> : null}
    </div>
  )
}
