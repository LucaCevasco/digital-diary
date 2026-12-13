import Link from "next/link"
import { localize, type Post } from "@/content/posts"
import { t, type Lang } from "@/lib/i18n"

export function PostRow({ post, lang }: { post: Post; lang: Lang }) {
  const { title, lang: written } = localize(post, lang)
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="flex flex-col gap-x-5 gap-y-1 border-t border-border py-3.5 text-sm first:border-t-0 hover:text-accent sm:flex-row sm:items-baseline"
    >
      <span className="flex shrink-0 items-baseline gap-3 text-xs text-muted-foreground sm:contents">
        <time dateTime={post.date}>{post.date}</time>
        {written !== lang && <span className="sm:order-last sm:ml-auto">{t(lang).onlyIn(written)}</span>}
      </span>
      <span lang={written}>{title}</span>
    </Link>
  )
}
