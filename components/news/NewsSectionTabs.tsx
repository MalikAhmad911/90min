import Link from 'next/link'

export type NewsSection = 'news' | 'transfers' | 'highlights'

const SECTIONS: { id: NewsSection; href: string; label: string }[] = [
  { id: 'news', href: '/news', label: 'Latest' },
  { id: 'transfers', href: '/transfers', label: 'Transfers' },
  { id: 'highlights', href: '/highlights', label: 'Highlights' },
]

/** Paths that belong to the News section, for the bottom bar's active tab. */
export const NEWS_SECTION_PATHS = SECTIONS.map((s) => s.href)

/**
 * The tabs across the top of the News section - headlines, the transfer
 * market and highlights live together, the way FotMob groups them.
 */
export function NewsSectionTabs({ current }: { current: NewsSection }) {
  return (
    <nav aria-label="News section" className="flex border-b border-divider px-2">
      {SECTIONS.map((s) => {
        const active = s.id === current
        return (
          <Link
            key={s.id}
            href={s.href}
            aria-current={active ? 'page' : undefined}
            className={`relative flex-1 py-3 text-center text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-green ${
              active ? 'text-content-primary' : 'text-content-muted hover:text-content-secondary'
            }`}
          >
            {s.label}
            {active && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-12 rounded-t-full bg-accent-green"
              />
            )}
          </Link>
        )
      })}
    </nav>
  )
}
