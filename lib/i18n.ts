export type Lang = 'en' | 'es'

export const LANGS: Lang[] = ['en', 'es']
export const LANG_COOKIE = 'lang'

export const isLang = (v: unknown): v is Lang => v === 'en' || v === 'es'

const dict = {
  en: {
    hello: "i'm",
    tagline: 'i write software. this is where i share what i’m working on and what i’ve been reading.',
    moreExperiments: 'experiments',
    allProjects: 'all projects',
    writing: 'essays',
    allWriting: 'browse by topic',
    related: 'from my workbench',
    map: 'world, step 51',
    tree: 'family tree of rule 402',
    by: 'by',
    watching: 'watched',
    reading: 'reading',
    finished: 'finished',
    filter: 'topics',
    all: 'all',
    onlyIn: (lang: Lang) => lang === 'es' ? 'in Spanish' : 'in English',
    back: 'all essays',
    bio: 'I make software. At Ping I worked on getting paid across borders. At TranscribeMe I worked on reading a voice note instead of having to listen to it.',
    readingNote: 'I like reading history and science fiction. I wrote about what John Keats is doing in Hyperion.',
    now: 'now',
    sections: {
      contact: 'contact',
      experience: 'experience',
      academic: 'education',
      projects: 'products I worked on',
      experiments: 'experiments',
      other: 'other projects',
    },
    cat: {
      technology: 'technology',
      thinking: 'thinking',
      literature: 'literature',
    },
  },
  es: {
    hello: 'soy',
    tagline: 'programo y de vez en cuando escribo sobre lo que hago y lo que leo.',
    moreExperiments: 'experimentos',
    allProjects: 'todos los proyectos',
    writing: 'ensayos',
    allWriting: 'explorar por tema',
    related: 'en el taller',
    map: 'mundo, paso 51',
    tree: 'árbol de la regla 402',
    by: 'por',
    watching: 'vi',
    reading: 'leo',
    finished: 'terminé',
    filter: 'temas',
    all: 'todo',
    onlyIn: (lang: Lang) => lang === 'en' ? 'en inglés' : 'en español',
    back: 'todos los ensayos',
    bio: 'Hago software. En Ping trabajé para que pudieras cobrar del exterior. En TranscribeMe, para que pudieras leer un audio sin tener que escucharlo.',
    readingNote: 'Me gusta leer historia y ciencia ficción. Acá escribí sobre qué hace John Keats en Hyperion.',
    now: 'hoy',
    sections: {
      contact: 'contacto',
      experience: 'experiencia',
      academic: 'formación',
      projects: 'productos en los que trabajé',
      experiments: 'experimentos',
      other: 'otros proyectos',
    },
    cat: {
      technology: 'tecnología',
      thinking: 'pensamiento',
      literature: 'literatura',
    },
  },
} as const

export const t = (lang: Lang) => dict[lang]
