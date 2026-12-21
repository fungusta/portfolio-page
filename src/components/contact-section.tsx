import { Fragment, type ReactElement } from "react"
import { trackClick } from "@/constants/analytics"
import { TEXT_LINK } from "@/constants/styles"

const contactLinks = [
  { href: "mailto:peterjosephfung@gmail.com", label: "Email", channel: "email" },
  { href: "https://linkedin.com/in/peterjosephfung", label: "LinkedIn", channel: "linkedin" },
  { href: "https://github.com/fungusta", label: "GitHub", channel: "github" },
]

// Closes every page with one line of ways to reach out, so a visitor can get in touch wherever they stop reading.
export const ContactSection = (): ReactElement => (
  <footer aria-label="Contact" className="py-12 sm:py-16">
    <p className="text-ink-faint leading-relaxed">
      If you&apos;d like to chat about a role, a project, or just say hi, I&apos;d love to hear from you.
    </p>
    <p className="mt-2">
      {contactLinks.map(({ href, label, channel }) => {
        const isExternal = href.startsWith("http")

        return (
          <Fragment key={channel}>
            <a
              href={href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className={TEXT_LINK}
              aria-label={isExternal ? `${label} (opens in a new tab)` : `${label} Peter`}
              tabIndex={0}
              {...trackClick("contact-click", { channel })}
            >
              {label}
            </a>
            <span className="text-ink-faint" aria-hidden="true">
              {" · "}
            </span>
          </Fragment>
        )
      })}
      <a
        href="/PeterJosephFungYuRen_Resume.pdf"
        download
        className={TEXT_LINK}
        aria-label="Download resume"
        tabIndex={0}
        {...trackClick("resume-download", { location: "contact" })}
      >
        Resume
      </a>
    </p>
  </footer>
)
