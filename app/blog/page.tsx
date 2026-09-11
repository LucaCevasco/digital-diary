import Link from "next/link"
import { PostCard } from "@/components/post-card"
import { categories, sortedPosts, type PostCategory } from "@/content/posts"
import { t } from "@/lib/i18n"
import { getLang } from "@/lib/lang"
import { cn } from "@/lib/utils"

// Filtering lives in the URL — shareable, and no client JS.
export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ c?: string }>
}) {
  const { c } = await searchParams
  const lang = await getLang()
  const l = t(lang)

  const active = categories.find(x => x === c) as PostCategory | undefined
  const filtered = active
    ? sortedPosts.filter(p => p.categories.includes(active))
    : sortedPosts

  const options: { value?: PostCategory; label: string }[] = [
    { label: l.all },
    ...categories.map(x => ({ value: x, label: l.cat[x] })),
  ]

  return (
    <div className="w-full px-4 md:px-6 max-w-[1400px] mx-auto py-12 md:py-16">
      <header className="space-y-3 mb-10">
        <p className="font-mono text-xs text-muted-foreground">
          <span className="text-accent">$</span> ls ~/tlzip/posts
        </p>
        <h1 className="font-mono text-4xl md:text-5xl font-medium lowercase tracking-tight">
          blog
        </h1>
        {l.blogIntro && (
          <p className="font-mono text-sm text-muted-foreground max-w-[60ch] leading-relaxed">
            {l.blogIntro}
          </p>
        )}
      </header>

      <div className="status-rule mb-4">
        <span>{l.filter}</span>
        <span className="rule-end whitespace-nowrap tabular-nums">
          {filtered.length} / {sortedPosts.length}
        </span>
      </div>

      <div className="mb-10 font-mono text-sm">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
          {l.category}
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {options.map(o => {
            const on = o.value === active
            const count = o.value
              ? sortedPosts.filter(p => p.categories.includes(o.value!)).length
              : sortedPosts.length
            return (
              <Link
                key={o.label}
                href={o.value ? `/blog?c=${o.value}` : "/blog"}
                aria-current={on ? "true" : undefined}
                className={cn(
                  "py-0.5 inline-flex items-baseline gap-1.5 transition-colors",
                  on ? "text-accent" : "text-muted-foreground hover:text-foreground"
                )}
              >
                [{on ? "x" : " "}] {o.label}
                <span className="text-xs tabular-nums">({count})</span>
              </Link>
            )
          })}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 ? (
          <div className="col-span-full border border-border py-10 text-center font-mono text-sm text-muted-foreground">
            <p>{l.noMatch}</p>
            <Link href="/blog" className="mt-3 inline-block text-accent hover:underline underline-offset-4">
              $ {l.reset} ↵
            </Link>
          </div>
        ) : (
          filtered.map(p => <PostCard key={p.id} post={p} lang={lang} />)
        )}
      </div>
    </div>
  )
}
