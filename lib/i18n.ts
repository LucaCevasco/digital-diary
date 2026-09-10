// Site language. Shell-flavoured labels ($ ls, cat foo.md, NORMAL) stay in
// English on purpose — a terminal doesn't translate. Only prose does.

export type Lang = 'en' | 'es'

export const LANGS: Lang[] = ['en', 'es']
export const LANG_COOKIE = 'lang'

export const isLang = (v: unknown): v is Lang => v === 'en' || v === 'es'

const dict = {
  en: {
    tagline:
      'i read a lot and write when something sticks. science fiction, ancient history, and the software i build for a living.',
    by: 'by',
    featured: 'featured',
    index: 'index',
    viewAll: 'view all',
    posts: 'posts',
    lastPost: 'last',
    keys: 'keys',
    blogIntro: "the long ones. usually a book i couldn't stop thinking about.",
    filter: 'filter',
    category: 'category',
    all: 'all',
    noMatch: 'nothing here.',
    reset: 'reset filter',
    onlyIn: (l: Lang) => `only in ${l}`,
    back: 'back',
    role: 'software engineer with a product head — crypto, mobile and AI, mostly the parts people actually touch.',
    bio: 'i build product at startups that got noticed: ping (y combinator s22) and transcribeme, which passed 2m users and won the la nación + visa innovation prize in 2023. the work i like is the kind that does not exist yet — bonding-curve launchpads, the first bridge between bittensor and multiversx, autonomous agents settling trades on-chain — shipped as something a person can actually use, not a demo. typescript and solidity pay the bills; the rest of my time goes to history, science fiction, and more used books than i have shelf space for.',
    sections: {
      synopsis: 'synopsis',
      contact: 'contact',
      experience: 'experience',
      academic: 'academic',
      projects: 'projects',
    },
    cat: {
      technology: 'technology',
      thinking: 'thinking',
      literature: 'literature',
    },
  },
  es: {
    tagline:
      'leo bastante y escribo cuando algo se me queda pegado. ciencia ficción, historia antigua y el software con el que me gano la vida.',
    by: 'por',
    featured: 'destacados',
    index: 'índice',
    viewAll: 'ver todo',
    posts: 'posts',
    lastPost: 'último',
    keys: 'teclas',
    blogIntro: 'los largos. normalmente un libro que no me pude sacar de la cabeza.',
    filter: 'filtro',
    category: 'categoría',
    all: 'todo',
    noMatch: 'no hay nada acá.',
    reset: 'limpiar filtro',
    onlyIn: (l: Lang) => `solo en ${l}`,
    back: 'volver',
    role: 'software engineer con cabeza de producto — crypto, mobile y AI, casi siempre la parte que el usuario toca.',
    bio: 'hago producto en startups que se hicieron notar: ping (y combinator s22) y transcribeme, que pasó los 2m de usuarios y ganó el premio a la innovación de la nación + visa en 2023. lo que más me gusta es lo que todavía no existe —launchpads con bonding curves, el primer bridge entre bittensor y multiversx, agentes autónomos cerrando trades on-chain— pero terminado como algo que alguien pueda usar de verdad, no como una demo. typescript y solidity pagan las cuentas; el resto del tiempo va a historia, ciencia ficción y más libros usados de los que me entran en la biblioteca.',
    sections: {
      synopsis: 'sinopsis',
      contact: 'contacto',
      experience: 'experiencia',
      academic: 'formación',
      projects: 'proyectos',
    },
    cat: {
      technology: 'tecnología',
      thinking: 'pensamiento',
      literature: 'literatura',
    },
  },
} as const

export const t = (lang: Lang) => dict[lang]
