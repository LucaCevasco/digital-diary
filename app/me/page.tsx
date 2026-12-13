import Image from "next/image"
import Link from "next/link"
import { experiments, otherProjects, products, type Project } from "@/content/projects"
import { t, type Lang } from "@/lib/i18n"
import { getLang } from "@/lib/lang"

const contacts = [
  { label: "github", href: "https://github.com/LucaCevasco" },
  { label: "twitter", href: "https://x.com/tlzip" },
  { label: "linkedin", href: "https://www.linkedin.com/in/lucacevasco/" },
  { label: "thelucazip@gmail.com", href: "mailto:thelucazip@gmail.com" },
]

const experience = [
  {
    years: "2025—", org: "GlobalStake",
    en: "Software engineer. Building the parts of a bare-metal staking platform that people use directly.",
    es: "Ingeniero de software. Desarrollo las interfaces de una plataforma de staking sobre servidores propios.",
  },
  {
    years: "2022—2025", org: "Rather Labs",
    en: "Blockchain and full-stack engineering. Scoped AI projects with clients and estimated what it would take to build them.",
    es: "Desarrollo full stack y blockchain. Definí con clientes el alcance y las estimaciones de proyectos de IA.",
  },
  {
    years: "2022—2025", org: "TranscribeMe",
    en: "Full-stack work on the WhatsApp and Telegram bot, then checkout and integrations for TranscribeGo.",
    es: "Desarrollo full stack del bot de WhatsApp y Telegram. Después, pagos e integraciones para TranscribeGo.",
  },
  {
    years: "2021—2022", org: "Settle Network · Ping (YC S22)",
    en: "Led the React Native app, including native modules, CI/CD and the team's development guidelines.",
    es: "Lideré el desarrollo de la app en React Native, los módulos nativos, el CI/CD y las guías del equipo.",
  },
  {
    years: "2021", org: "Antorcha Digital",
    en: "Led the team building a hybrid app in React Native and TypeScript.",
    es: "Lideré el equipo que desarrolló una app híbrida en React Native y TypeScript.",
  },
  {
    years: "2021", org: "Kovix",
    en: "Built TypeScript microservices with NestJS and a frontend in Angular.",
    es: "Desarrollé microservicios en TypeScript con NestJS y un frontend en Angular.",
  },
  {
    years: "2020—2021", org: "Rather Labs",
    en: "Worked on a social network in React Native and web interfaces in Next.js.",
    es: "Trabajé en una red social en React Native e interfaces web en Next.js.",
  },
]

const education = [
  {
    en: "Computer engineering at UADE, in progress.",
    es: "Ingeniería en Informática en UADE, en curso.",
  },
  {
    en: "Contributed algorithms, data analysis and evaluation metrics to an AI research project.",
    es: "Colaboré en un proyecto de investigación en IA con algoritmos, análisis de datos y métricas de evaluación.",
  },
  {
    en: "I study blockchain architecture, decentralized systems and applied AI on my own.",
    es: "Por mi cuenta estudio arquitectura blockchain, sistemas descentralizados e IA aplicada.",
  },
]

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="space-y-6">
      <h2 className="status-rule">{title}</h2>
      {children}
    </section>
  )
}

function ProjectEntry({ project, lang }: { project: Project; lang: Lang }) {
  const copy = t(lang)
  const isGarden = project.id === "meme-garden"
  const isPietro = project.id === "pietro"
  return (
    <article id={project.id} className="grid gap-x-8 gap-y-3 sm:grid-cols-[30%_1fr] sm:grid-rows-[auto_1fr]">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-lg font-medium"><a href={project.href} className="ink-link">{project.name} ↗</a></h3>
        <time className="text-xs text-muted-foreground">{project.year}</time>
      </div>
      <div className="space-y-3 sm:col-start-1 sm:row-span-2 sm:row-start-1">
        <a href={isGarden ? project.image.src : project.href} className="block" aria-label={isGarden ? copy.map : project.name}>
          <picture>
            {isPietro && <source media="(prefers-reduced-motion: reduce)" srcSet="/images/projects/pietro-still.png" />}
            <Image
              src={project.image}
              alt=""
              sizes="(max-width: 639px) 90vw, 280px"
              unoptimized={isGarden || isPietro}
              className={isPietro ? "w-40 sm:mx-auto [image-rendering:pixelated]" : "h-auto w-full border border-border hover:border-accent"}
            />
          </picture>
          {isGarden && <span className="ink-link mt-1 block text-xs">{copy.map} ↗</span>}
        </a>
        {isGarden && (
          <a href="/images/projects/meme-tree.webp" className="block">
            <Image src="/images/projects/meme-tree.webp" width={1320} height={950} unoptimized alt="" className="w-full border border-border hover:border-accent" />
            <span className="ink-link mt-1 block text-xs">{copy.tree} ↗</span>
          </a>
        )}
      </div>
      <div className="space-y-3">
        <p className="font-sans text-base leading-relaxed">{project.body[lang]}</p>
        {project.detail && <p className="text-sm leading-relaxed">{project.detail[lang]}</p>}
        <p className="text-xs leading-relaxed text-muted-foreground">{project.stack}</p>
      </div>
    </article>
  )
}

export default async function MePage() {
  const lang = await getLang()
  const copy = t(lang)
  const sections = copy.sections

  return (
    <div className="mx-auto max-w-[960px] space-y-14 px-5 pt-10 md:px-8 md:pt-16">
      <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-5 sm:gap-x-10">
        <h1 className="text-3xl font-medium tracking-tight sm:text-5xl">luca cevasco</h1>
        <Image src="/me.jpg" alt="" width={144} height={144} priority className="size-20 border border-border object-cover grayscale sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:size-36" />
        <div className="col-span-2 max-w-[65ch] space-y-3 font-sans text-base leading-relaxed sm:col-span-1">
          <p>{copy.bio}</p>
          <Link className="block hover:underline underline-offset-4" href="/blog/gods-ai-dan-simmons-hyperion">
            {copy.readingNote} <span className="text-accent">↗</span>
          </Link>
        </div>
        <nav className="col-span-2 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a href="#experiments" className="ink-link">{sections.experiments}</a>
          <a href="#contact" className="ink-link">{sections.contact}</a>
          <a href="#experience" className="ink-link">{sections.experience}</a>
        </nav>
      </div>

      <Section id="projects" title={sections.projects}>
        <div className="space-y-10">
          {products.map(project => <ProjectEntry key={project.id} project={project} lang={lang} />)}
        </div>
      </Section>
      <Section id="experiments" title={sections.experiments}>
        <div className="space-y-10">
          {experiments.map(project => <ProjectEntry key={project.id} project={project} lang={lang} />)}
        </div>
      </Section>
      <Section id="other" title={sections.other}>
        <ul className="space-y-5">
          {otherProjects.map(project => (
            <li key={project.name} className="space-y-1">
              <h3>{project.name} <span className="text-xs text-muted-foreground">{project.stack}</span></h3>
              <p className="font-sans">{project[lang]}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="contact" title={sections.contact}>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {contacts.map(contact => <a key={contact.href} href={contact.href} className="ink-link">{contact.label}</a>)}
        </div>
      </Section>
      <Section id="experience" title={sections.experience}>
        <ul className="space-y-6">
          {experience.map(job => (
            <li key={job.org + job.years} className="grid items-baseline gap-1 sm:grid-cols-[8rem_1fr]">
              <span className="text-xs text-muted-foreground">{job.years}{job.years.endsWith('—') && copy.now}</span>
              <div className="space-y-1">
                <h3 className="text-sm">{job.org}</h3>
                <p className="font-sans text-sm leading-relaxed text-muted-foreground">{job[lang]}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="education" title={sections.academic}>
        <ul className="space-y-2 font-sans text-sm leading-relaxed">
          {education.map(item => <li key={item.en}>{item[lang]}</li>)}
        </ul>
      </Section>
    </div>
  )
}
