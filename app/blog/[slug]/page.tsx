import { getPostBySlug, localize } from "@/content/posts"
import { experiments } from "@/content/projects"
import { PostMeta } from "@/components/post-card"
import { t } from "@/lib/i18n"
import { getLang } from "@/lib/lang"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import * as React from "react"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getPostBySlug((await params).slug)
  if (!post) return {}
  const { title, excerpt } = localize(post, await getLang())
  return { title, description: excerpt }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const lang = await getLang()
  const copy = t(lang)
  const { title, excerpt, content, projects, lang: written } = localize(post, lang)

  // Strip a leading H1 from the markdown body — the page already renders the title.
  const body = content.replace(/^\s*#\s+[^\n]+\n+/, "")

  return (
    <div className="w-full px-4 md:px-6 max-w-[800px] mx-auto py-10 md:py-16 font-mono">
      <nav className="mb-8 text-sm">
        <Link href="/blog" className="ink-link">← {copy.back}</Link>
      </nav>

      <header className="mb-10 grid grid-cols-[1fr_6rem] items-center gap-5 border-b border-border pb-8 sm:grid-cols-[1fr_11rem] sm:gap-x-10">
        <div className="space-y-4 sm:self-end">
          <PostMeta post={post} lang={lang} />
          <h1 lang={written} className="text-2xl font-medium leading-tight tracking-tight sm:text-4xl">{title}</h1>
        </div>
        <figure className="col-start-2 row-start-1 sm:row-span-2">
          <a href={post.cover.source ?? post.cover.src.src} className="block text-xs text-muted-foreground hover:text-accent">
            <Image src={post.cover.src} alt="" priority sizes="(min-width: 640px) 176px, 96px" className="mb-2 h-auto w-full" />
            {post.cover.credit} ↗
          </a>
        </figure>
        <p lang={written} className="col-span-2 self-start font-sans text-lg leading-relaxed sm:col-span-1">{excerpt}</p>
      </header>

      {/* Body */}
      <article lang={written} className="font-sans text-base leading-[1.75]">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => (
              <h1 className="font-mono text-2xl md:text-3xl font-medium tracking-tight mt-12 mb-4 text-foreground">
                {children}
              </h1>
            ),
            h2: ({ children }) => (
              <h2 className="font-mono text-xl md:text-2xl font-medium tracking-tight mt-10 mb-3 pl-3 border-l-2 border-accent text-foreground">
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="font-mono text-lg font-medium tracking-tight mt-8 mb-2 text-foreground">
                <span className="text-accent">## </span>
                {children}
              </h3>
            ),
            h4: ({ children }) => (
              <h4 className="font-mono text-base font-medium tracking-tight mt-6 mb-2 text-foreground">
                <span className="text-accent">### </span>
                {children}
              </h4>
            ),
            p: ({ children }) => (
              <p className="mb-5">{children}</p>
            ),
            a: ({ href, children }) => (
              <a
                href={href}
                target={href?.startsWith("http") ? "_blank" : undefined}
                rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent transition-colors"
              >
                {children}
              </a>
            ),
            ul: ({ children }) => (
              <ul className="list-none pl-0 mb-5 space-y-1.5">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal pl-6 mb-5 space-y-1.5 marker:text-accent marker:font-mono">{children}</ol>
            ),
            li: ({ children }) => (
              <li className="pl-5 relative before:content-['—'] before:absolute before:left-0 before:text-accent font-sans">
                {children}
              </li>
            ),
            blockquote: ({ children }) => (
              <blockquote className="border-l-2 border-accent pl-4 my-6 text-muted-foreground italic">
                {children}
              </blockquote>
            ),
            code: ({ className, children, ...props }: React.HTMLAttributes<HTMLElement> & { className?: string }) => {
              const isBlock = className?.startsWith("language-")
              if (isBlock) {
                return (
                  <code className="font-mono text-[13px]" {...props}>
                    {children}
                  </code>
                )
              }
              return (
                <code className="font-mono text-[0.9em] bg-card border border-border px-1 py-0.5 text-accent" {...props}>
                  {children}
                </code>
              )
            },
            pre: ({ children }) => (
              <pre className="font-mono text-[13px] bg-card border border-border p-4 my-5 overflow-x-auto leading-relaxed">
                {children}
              </pre>
            ),
            hr: () => (
              <hr className="my-8 border-0 border-t border-border" />
            ),
            strong: ({ children }) => (
              <strong className="font-semibold text-foreground">{children}</strong>
            ),
            em: ({ children }) => (
              <em className="italic">{children}</em>
            ),
            img: (props) => (
              // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
              <img {...props} className="my-6 border border-border max-w-full h-auto" />
            ),
          }}
        >
          {body}
        </ReactMarkdown>
      </article>

      {projects && (
        <aside className="mt-12 space-y-5">
          <h2 className="status-rule">{copy.related}</h2>
          {experiments.filter(project => projects[project.id]).map(project => (
            <Link key={project.id} href={`/me#${project.id}`} lang={written} className="group block text-sm leading-relaxed">
              <span className="text-accent group-hover:underline underline-offset-4">{project.name} ↗</span>{" "}
              {projects[project.id]}
            </Link>
          ))}
        </aside>
      )}
      <div className="mt-12 border-t border-border pt-6 text-sm">
        <Link href="/blog" className="ink-link">← {copy.back}</Link>
      </div>
    </div>
  )
}
