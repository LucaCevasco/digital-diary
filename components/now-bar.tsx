import Link from "next/link"
import { getNow } from "@/lib/now"
import { t, type Lang } from "@/lib/i18n"

const stars = (r: number) => "★".repeat(Math.floor(r)) + (r % 1 >= 0.5 ? "½" : "")

/** A second status line under the nav: what I last watched, what I'm reading. */
export async function NowBar({ lang }: { lang: Lang }) {
  const { watching, reading } = await getNow()
  if (!watching && !reading) return null

  const l = t(lang)

  return (
    <div className="border-b border-border bg-card/40">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
        {watching && (
          <span className="flex items-baseline gap-2 min-w-0">
            <span className="text-accent shrink-0">▶</span>
            <span className="shrink-0">{l.watching}</span>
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
          </span>
        )}

        {watching && reading && <span className="hidden sm:inline opacity-40">·</span>}

        {reading && (
          <span className="flex items-baseline gap-2 min-w-0">
            <span className="text-accent shrink-0">▤</span>
            <span className="shrink-0">{l.reading}</span>
            <Link
              href={reading.url}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate text-foreground hover:text-accent transition-colors"
            >
              {reading.title}
            </Link>
            {reading.author && <span className="truncate">— {reading.author}</span>}
          </span>
        )}
      </div>
    </div>
  )
}
