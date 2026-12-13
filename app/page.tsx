import Image from "next/image"
import Link from "next/link"
import { PostCard } from "@/components/post-card"
import { PostRow } from "@/components/post-row"
import { sortedPosts } from "@/content/posts"
import { experiments } from "@/content/projects"
import { t } from "@/lib/i18n"
import { getLang } from "@/lib/lang"

export default async function Home() {
  const lang = await getLang()
  const copy = t(lang)
  const [pietro, ...others] = experiments
  const lead = sortedPosts.find(post => post.featured) ?? sortedPosts[0]

  return (
    <div className="page-width pb-4">
      <section className="relative space-y-5 py-10 sm:py-14 sm:pr-60 md:py-16 md:pr-80">
        <h1 className="flex h-24 items-center text-5xl font-medium tracking-tight sm:h-auto sm:text-6xl md:text-7xl">
          <span className="caret">tlzip</span>
        </h1>
        <p className="max-w-[54ch] text-pretty text-base leading-relaxed md:text-lg">
          {copy.hello} <Link href="/me" className="ink-link">luca cevasco</Link>. {copy.tagline}
        </p>
        <Link href={`/me#${pietro.id}`} className="group block max-w-[64ch] text-pretty text-sm leading-relaxed text-muted-foreground">
          <picture className="absolute top-10 right-0 sm:top-1/2 sm:right-4 sm:-translate-y-1/2 md:right-10">
            <source media="(prefers-reduced-motion: reduce)" srcSet="/images/projects/pietro-still.png" />
            <Image
              src={pietro.image}
              width={400}
              height={400}
              alt=""
              priority
              unoptimized
              className="w-24 [image-rendering:pixelated] group-hover:outline group-focus-visible:outline outline-offset-4 outline-accent sm:w-44 md:w-56"
            />
          </picture>
          <span className="text-accent group-hover:underline underline-offset-4">{pietro.name} ↗</span>{" "}
          {pietro.intro[lang]}
        </Link>
      </section>

      <section>
        <div className="status-rule mb-6">
          <h2>{copy.moreExperiments}</h2>
          <Link href="/me#projects" className="ink-link">{copy.allProjects}</Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          {others.map(project => (
            <Link key={project.id} href={`/me#${project.id}`} className="group">
              <div className="relative aspect-[2/1] overflow-hidden border border-border group-hover:border-accent">
                <Image
                  src={"preview" in project ? project.preview : project.image}
                  alt=""
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1080px) 48vw, 500px"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 text-lg font-medium group-hover:text-accent">
                {project.name} <span className="text-sm text-accent">↗</span>
              </h3>
              <p className="mt-1.5 max-w-[55ch] font-sans text-base leading-relaxed">{project.intro[lang]}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14 md:mt-20">
        <div className="status-rule mb-6">
          <h2>{copy.writing}</h2>
          <Link href="/blog" className="ink-link">{copy.allWriting}</Link>
        </div>
        {lead && <PostCard post={lead} lang={lang} heading="h3" />}
        <div className="mt-7 border-y border-border">
          {sortedPosts.filter(post => post !== lead).map(post => (
            <PostRow key={post.id} post={post} lang={lang} />
          ))}
        </div>
      </section>
    </div>
  )
}
