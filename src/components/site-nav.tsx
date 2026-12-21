'use client'

import type { ReactElement } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { trackClick } from '@/constants/analytics'

const pageLinks = [
  { href: '/projects', label: 'Projects' },
  { href: '/experience', label: 'Experience' },
  { href: '/blog', label: 'Blog' },
]

interface SiteNavProps {
  // Hides the Blog link until the first post is published
  hasPosts: boolean
}

const FOCUS_RING = 'rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40'

// Plain header shared by every page: name on the left, page links on the right (below it on narrow phones).
export const SiteNav = ({ hasPosts }: SiteNavProps): ReactElement => {
  const pathname = usePathname()

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-6 sm:pt-10 font-sans">
      <Link
        href="/"
        className={`whitespace-nowrap font-bold text-ink transition-colors hover:text-secondary ${FOCUS_RING}`}
        aria-label="Peter Fung, home"
        aria-current={pathname === '/' ? 'page' : undefined}
        tabIndex={0}
      >
        Peter Fung
      </Link>

      <nav aria-label="Main">
        <ul className="flex items-center gap-4 whitespace-nowrap sm:gap-6 text-sm sm:text-base">
          {pageLinks.map(({ href, label }) => {
            if (href === '/blog' && !hasPosts) return null
            const isCurrent = pathname === href || pathname.startsWith(`${href}/`)

            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`transition-colors ${FOCUS_RING} ${
                    isCurrent ? 'font-semibold text-ink' : 'text-ink-soft hover:text-ink'
                  }`}
                  aria-current={isCurrent ? 'page' : undefined}
                  tabIndex={0}
                >
                  {label}
                </Link>
              </li>
            )
          })}
          <li>
            <a
              href="/PeterJosephFungYuRen_Resume.pdf"
              download
              className={`text-ink-soft transition-colors hover:text-ink ${FOCUS_RING}`}
              aria-label="Download resume"
              tabIndex={0}
              {...trackClick('resume-download', { location: 'nav' })}
            >
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
