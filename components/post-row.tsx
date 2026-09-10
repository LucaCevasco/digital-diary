import Link from "next/link"
import { localize, type Post } from "@/content/posts"
import { t, type Lang } from "@/lib/i18n"
import { isoDate } from "./post-card"

/** One line per post — the `ls` view. */
export function PostRow({ post, lang }: { post: Post; lang: Lang }) {
  const { title, lang: written } = localize(post, lang)
  const l = t(lang)

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex items-baseline gap-3 border-t border-border first:border-t-0 py-2.5 font-mono text-sm hover:bg-card transition-colors"
    >
      <time dateTime={isoDate(post.date)} className="text-xs text-muted-foreground tabular-nums shrink-0">
        {isoDate(post.date)}
      </time>
      <span lang={written} className="truncate text-foreground group-hover:text-accent transition-colors">
        {title}
      </span>
      <span className="ml-auto hidden shrink-0 text-xs text-muted-foreground sm:inline">
        {post.categories.map(c => l.cat[c]).join(" ")}
      </span>
    </Link>
  )
}
