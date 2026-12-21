import type { ReactElement } from "react"
import Link from "next/link"
import { MORE_LINK } from "@/constants/styles"

// Inner pages carry no menu, just one quiet link back to the home page, which is the site's index.
export const HomeLink = (): ReactElement => (
  <header className="pt-16 sm:pt-24">
    <Link href="/" className={MORE_LINK} aria-label="Peter Fung, back to the home page" tabIndex={0}>
      ← Peter Fung
    </Link>
  </header>
)
