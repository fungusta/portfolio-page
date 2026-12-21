import type { ReactElement, ReactNode } from "react"
import { LONG_ONLY } from "@/constants/styles"

interface LeaderRowProps {
  children: ReactNode
  // Grey secondary text: after an em dash on wider screens, on its own line on phones
  detail?: ReactNode
  // Extra classes for the detail, e.g. SHORT_ONLY to drop it from the long version
  detailClassName?: string
  // Right-hand value, e.g. a date; without one the row has no dotted leader
  aside?: ReactNode
  // A sentence or two under the row, shown only in the long version of the page
  longNote?: ReactNode
  // Leave the whole row out of the short version of the page
  isLongOnly?: boolean
}

// One index row: text on the left, a dotted leader, and a small grey value on the right.
export const LeaderRow = ({
  children,
  detail,
  detailClassName = "",
  aside,
  longNote,
  isLongOnly = false,
}: LeaderRowProps): ReactElement => (
  <li className={`py-1 ${isLongOnly ? LONG_ONLY : ""}`}>
    <div className="flex items-baseline gap-2">
      <span className="min-w-0">
        {children}
        {detail ? (
          <span className={`block text-ink-faint sm:inline ${detailClassName}`}>
            <span className="hidden sm:inline"> — </span>
            {detail}
          </span>
        ) : null}
      </span>
      {aside ? (
        <>
          <span aria-hidden="true" className="min-w-4 flex-1 -translate-y-1 border-b border-dotted border-ink/25" />
          <span className="shrink-0 font-sans text-sm text-ink-faint">{aside}</span>
        </>
      ) : null}
    </div>
    {longNote ? <p className={`${LONG_ONLY} mt-1 mb-3 text-ink-soft leading-relaxed`}>{longNote}</p> : null}
  </li>
)
