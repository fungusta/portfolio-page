import type { ReactElement, ReactNode } from "react"

interface LeaderRowProps {
  children: ReactNode
  // Grey secondary text: after an em dash on wider screens, on its own line on phones
  detail?: ReactNode
  // Right-hand value, e.g. a date or ↗
  aside: ReactNode
}

// One index row: text on the left, a dotted leader, and a small grey value on the right.
export const LeaderRow = ({ children, detail, aside }: LeaderRowProps): ReactElement => (
  <li className="flex items-baseline gap-2 py-1">
    <span className="min-w-0">
      {children}
      {detail ? (
        <span className="block text-ink-faint sm:inline">
          <span className="hidden sm:inline"> — </span>
          {detail}
        </span>
      ) : null}
    </span>
    <span aria-hidden="true" className="min-w-4 flex-1 -translate-y-1 border-b border-dotted border-ink/25" />
    <span className="shrink-0 font-sans text-sm text-ink-faint">{aside}</span>
  </li>
)
