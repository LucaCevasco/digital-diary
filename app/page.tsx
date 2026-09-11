import Link from "next/link"
import { PostCard } from "@/components/post-card"
import { PostRow } from "@/components/post-row"
import { featuredPosts, sortedPosts } from "@/content/posts"
import { t } from "@/lib/i18n"
import { getLang } from "@/lib/lang"

export default async function Home() {
  const lang = await getLang()
  const l = t(lang)

  return (
    <div className="w-full px-4 md:px-6 max-w-[1400px] mx-auto">
      {/* Hero */}
      <section className="py-16 md:py-24 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="space-y-6">
          <p className="font-mono text-xs text-muted-foreground tracking-wide">
            <span className="text-accent">$</span> whoami
          </p>
          <h1 className="font-mono text-5xl sm:text-6xl md:text-7xl font-medium tracking-tight lowercase">
            <span className="caret">tlzip</span>
          </h1>
          {l.tagline && (
            <p className="font-mono text-base md:text-lg text-muted-foreground max-w-[60ch] leading-relaxed">
              {l.tagline}
            </p>
          )}
          <p className="font-mono text-sm text-muted-foreground">
            {l.by}{" "}
            <Link href="/me" className="text-foreground hover:text-accent transition-colors">
              luca cevasco
            </Link>
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm pt-2">
            {[
              { href: "/blog", cmd: "cat blog.md" },
              { href: "/me", cmd: "man luca" },
              { href: "/feed.xml", cmd: "curl feed.xml" },
            ].map(c => (
              <Link
                key={c.href}
                href={c.href}
                className="group inline-flex items-center gap-2 text-accent hover:underline underline-offset-4"
              >
                <span className="text-muted-foreground group-hover:text-accent">$</span>
                {c.cmd}
                <span className="opacity-70">↵</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Compact metadata block — like a tmux right-side status */}
        <aside className="hidden lg:block font-mono text-xs text-muted-foreground border border-border p-4 min-w-[240px] space-y-1">
          <div className="flex justify-between gap-4">
            <span>host</span>
            <span className="text-foreground">tlzip.local</span>
          </div>
          <div className="flex justify-between gap-4">
            <span>{l.posts}</span>
            <span className="text-foreground tabular-nums">{sortedPosts.length}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span>{l.lastPost}</span>
            <span className="text-foreground tabular-nums">{sortedPosts[0].date}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span>lang</span>
            <span className="text-foreground">en · es</span>
          </div>
          <div className="border-t border-border pt-2 mt-2">
            {l.keys}: h b m
          </div>
        </aside>
      </section>

      {/* Featured */}
      <section className="space-y-6 pt-4">
        <div className="status-rule">
          <span>{l.featured}</span>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredPosts.map(post => (
            <PostCard key={post.id} post={post} lang={lang} />
          ))}
        </div>
      </section>

      {/* Everything, one line each */}
      <section className="space-y-4 pt-16">
        <div className="status-rule">
          <span>{l.index}</span>
          <Link href="/blog" className="hover:text-accent transition-colors whitespace-nowrap">
            {l.filter} →
          </Link>
        </div>
        <div className="border border-border px-4">
          {sortedPosts.map(post => (
            <PostRow key={post.id} post={post} lang={lang} />
          ))}
        </div>
      </section>
    </div>
  )
}
