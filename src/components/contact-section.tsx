import type { ReactElement } from "react"
import { trackClick } from "@/constants/analytics"
import { TEXT_LINK } from "@/constants/styles"

const contactLinks = [
  { href: "https://linkedin.com/in/peterjosephfung", label: "LinkedIn", channel: "linkedin" },
  { href: "https://github.com/fungusta", label: "GitHub", channel: "github" },
  { href: "mailto:peterjosephfung@gmail.com", label: "Email", channel: "email" },
]

// Closes every page so a visitor can reach out wherever they stop reading.
export const ContactSection = (): ReactElement => (
  <footer aria-labelledby="contact-heading" className="border-t border-ink/10 py-10 sm:py-12">
    <h2 id="contact-heading" className="text-lg font-bold text-ink">
      Let&apos;s connect
    </h2>
    <p className="mt-2 text-ink-soft leading-relaxed">
      If you&apos;d like to chat about a role, a project, or just say hi, I&apos;d love to hear from you.
    </p>

    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
      {contactLinks.map(({ href, label, channel }) => {
        const isExternal = href.startsWith("http")

        return (
          <li key={channel}>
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
          </li>
        )
      })}
      <li>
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
      </li>
    </ul>
  </footer>
)
