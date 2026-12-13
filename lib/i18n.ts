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
    role: 'software engineer with a product head — crypto, mobile and AI, mostly the parts people actually touch.',
    bio: 'i build product at startups that got noticed: ping (y combinator s22) and transcribeme, the one that passed 2m users and won the la nación + visa innovation prize in 2023. the work i like is the kind that does not exist yet — bonding-curve launchpads, the first bridge between bittensor and multiversx, autonomous agents settling trades on-chain in the early days of AI— shipped as something a person can actually use, not a demo. typescript, rust and solidity pay the bills; the rest of my time goes to history and science fiction.',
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
    role: 'software engineer con cabeza de producto — crypto, mobile y AI, casi siempre la parte que el usuario toca.',
    bio: 'hago producto en startups que se hicieron notar: ping (y combinator s22) y transcribeme, la cual pasó los 2m de usuarios y ganó el premio a la innovación de la nación + visa en 2023. lo que más me gusta es trabajar lo que todavía no existe —anteriormente, launchpads con bonding curves, el primer bridge entre bittensor y multiversx, agentes autónomos cerrando trades on-chain en los primeros momentos de la AI— pero terminado como algo que alguien realmente disfrute usar. suelo trabajar con typescript, solidity y rust; el resto del tiempo va a historia y ciencia ficción.',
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
