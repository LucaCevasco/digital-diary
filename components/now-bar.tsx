import Link from "next/link"
import { getNow, type Book } from "@/lib/now"
import { t, type Lang } from "@/lib/i18n"

const stars = (r: number) => "★".repeat(Math.floor(r)) + (r % 1 >= 0.5 ? "½" : "")

function Entry({
  glyph,
  label,
  children,
}: {
  glyph: string
  label: string
  children: React.ReactNode
}) {
  return (
    <span className="flex items-baseline gap-2 min-w-0">
      <span className="text-accent shrink-0">{glyph}</span>
      <span className="shrink-0">{label}</span>
      {children}
    </span>
  )
}

function BookLink({ book }: { book: Book }) {
  return (
    <>
      <Link
        href={book.url}
        target="_blank"
        rel="noopener noreferrer"
        className="truncate text-foreground hover:text-accent transition-colors"
      >
        {book.title}
      </Link>
      {book.author && <span className="truncate">— {book.author}</span>}
    </>
  )
}

/** A second status line under the nav: what I watched, what I'm reading. */
export async function NowBar({ lang }: { lang: Lang }) {
  const { watching, reading, finished } = await getNow()
  if (!watching && !reading && !finished) return null

  const l = t(lang)
  return (
    <div className="border-b border-border bg-card/40">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-2 flex flex-wrap items-baseline gap-x-6 gap-y-1 font-mono text-xs text-muted-foreground">
        {watching && (
          <Entry glyph="▶" label={l.watching}>
            <Link
              href={watching.url}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate text-foreground hover:text-accent transition-colors"
            >
              {watching.title}
              {watching.year && ` (${watching.year})`}
            </Link>
            {watching.rating && (
              <span className="text-accent shrink-0" aria-label={`${watching.rating} out of 5`}>
                {stars(watching.rating)}
              </span>
            )}
          </Entry>
        )}

        {reading && (
          <Entry glyph="▤" label={l.reading}>
            <BookLink book={reading} />
          </Entry>
        )}

        {finished && (
          <Entry glyph="✓" label={l.finished}>
            <BookLink book={finished} />
          </Entry>
        )}
      </div>
    </div>
  )
}
