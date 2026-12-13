import Link from "next/link"
import { PostCard } from "@/components/post-card"
import { categories, sortedPosts } from "@/content/posts"
import { t } from "@/lib/i18n"
import { getLang } from "@/lib/lang"

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c: category } = await searchParams
  const lang = await getLang()
  const copy = t(lang)
  const active = categories.find(option => option === category)
  const posts = active ? sortedPosts.filter(post => post.categories.includes(active)) : sortedPosts

  return (
    <div className="page-width pt-10 md:pt-16">
      <h1 className="text-4xl font-medium tracking-tight md:text-5xl">{copy.writing}</h1>
      <nav aria-label={copy.filter} className="my-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {[undefined, ...categories].map(option => (
          <Link
            key={option ?? "all"}
            href={option ? `/blog?c=${option}` : "/blog"}
            aria-current={active === option ? "page" : undefined}
            className={active === option ? "text-accent" : "text-muted-foreground hover:text-foreground"}
          >
            [{active === option ? "x" : " "}] {option ? copy.cat[option] : copy.all}
          </Link>
        ))}
      </nav>
      <div className="divide-y divide-border border-y border-border">
        {posts.map(post => (
          <div key={post.id} className="py-8"><PostCard post={post} lang={lang} /></div>
        ))}
      </div>
    </div>
  )
}
