// Shared class strings. Kept out of 'use client' modules so server components can import them.

const FOCUS_RING = "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30"

// Inline text link: ink with a soft grey underline that darkens on hover
export const TEXT_LINK = `text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink ${FOCUS_RING}`

// Small grey "see more" link under an index list, e.g. "All posts →"
export const MORE_LINK = `font-sans text-sm text-ink-faint transition-colors hover:text-ink ${FOCUS_RING}`

// Thin rule between entries in a list (projects, roles)
export const ENTRY_DIVIDER = "border-t border-ink/10 pt-10 first:border-t-0 first:pt-0"
