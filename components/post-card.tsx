import Image from "next/image"
import Link from "next/link"
import { localize, type Post } from "@/content/posts"
import { t, type Lang } from "@/lib/i18n"

type PostProps = { post: Post; lang: Lang }

export function PostMeta({ post, lang }: PostProps) {
  const copy = t(lang)
  const { lang: written } = localize(post, lang)

  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-muted-foreground">
      <time dateTime={post.date}>{post.date}</time>
      <span>{post.categories.map(category => copy.cat[category]).join(" / ")}</span>
      {written !== lang && <span className="text-accent">{copy.onlyIn(written)}</span>}
    </div>
  )
}

export function PostCard({ post, lang, heading: Heading = "h2" }: PostProps & { heading?: "h2" | "h3" }) {
  const { title, excerpt, lang: written } = localize(post, lang)

  return (
    <Link href={`/blog/${post.slug}`} className="group grid grid-cols-[5.5rem_1fr] items-start gap-x-5 gap-y-3 sm:grid-cols-[9rem_1fr] sm:items-center sm:gap-x-8">
      <Image
        src={post.cover.src}
        alt=""
        sizes="(min-width: 640px) 144px, 88px"
        className="aspect-[4/5] w-full border border-border object-cover object-[center_25%] group-hover:border-accent sm:row-span-2"
      />
      <div className="space-y-3 self-end">
        <PostMeta post={post} lang={lang} />
        <Heading lang={written} className="text-lg font-medium leading-snug tracking-tight group-hover:text-accent sm:text-2xl">
          {title}
        </Heading>
      </div>
      <p lang={written} className="col-span-2 max-w-[65ch] self-start font-sans text-base leading-relaxed sm:col-span-1">
        {excerpt}
      </p>
    </Link>
  )
}
