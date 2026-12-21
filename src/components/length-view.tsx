'use client'

import { createContext, useContext, useState, type KeyboardEvent, type ReactElement, type ReactNode } from 'react'
import { trackClick } from '@/constants/analytics'

type Length = 'short' | 'long'

const LENGTHS: Length[] = ['short', 'long']

const LABELS: Record<Length, { text: string; ariaLabel: string }> = {
  short: { text: 'Short', ariaLabel: 'Short version' },
  long: { text: 'Yap', ariaLabel: 'Yap (long version)' },
}

const LengthContext = createContext<{ length: Length; setLength: (length: Length) => void } | null>(null)

// Wraps a page that has a short and a long version. Both are in the HTML; this only flips data-length,
// and the SHORT_ONLY / LONG_ONLY classes (constants/styles.ts) show or hide content from that. Starts short.
export const LengthView = ({ children }: { children: ReactNode }): ReactElement => {
  const [length, setLength] = useState<Length>('short')

  return (
    <LengthContext.Provider value={{ length, setLength }}>
      <div className="group/length" data-length={length}>
        {children}
      </div>
    </LengthContext.Provider>
  )
}

// "Short / Yap" switch; place it anywhere inside a <LengthView>.
export const LengthToggle = (): ReactElement | null => {
  const context = useContext(LengthContext)
  if (!context) return null

  const { length, setLength } = context

  // Left / right arrows move between the two options, as in any segmented control
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>): void => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const next: Length = length === 'short' ? 'long' : 'short'
    setLength(next)
    document.getElementById(`length-${next}`)?.focus()
  }

  return (
    <div role="group" aria-label="Page length" className="flex shrink-0 items-baseline gap-1.5 font-sans text-sm">
      {LENGTHS.map((option, index) => {
        const isCurrent = option === length

        return (
          <span key={option} className="flex items-baseline gap-1.5">
            {index > 0 ? (
              <span className="text-ink-faint" aria-hidden="true">
                /
              </span>
            ) : null}
            <button
              id={`length-${option}`}
              type="button"
              aria-pressed={isCurrent}
              aria-label={LABELS[option].ariaLabel}
              tabIndex={0}
              onClick={() => setLength(option)}
              onKeyDown={handleKeyDown}
              className={`rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 ${
                isCurrent ? 'text-ink underline decoration-ink underline-offset-4' : 'text-ink-faint hover:text-ink'
              }`}
              {...trackClick('length-toggle', { version: option })}
            >
              {LABELS[option].text}
            </button>
          </span>
        )
      })}
    </div>
  )
}
