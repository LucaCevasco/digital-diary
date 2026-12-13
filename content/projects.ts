import type { StaticImageData } from "next/image"
import type { Lang } from "@/lib/i18n"
import pietro from "@/public/images/projects/pietro.gif"
import garden from "@/public/images/projects/meme-garden.webp"
import silkMonad from "@/public/images/projects/silk-monad.jpg"
import transcribeMe from "@/public/images/projects/transcribeme.png"
import ping from "@/public/images/projects/ping.jpg"
import bridge from "@/public/images/projects/tao-bridge.png"
import transcribeGo from "@/public/images/projects/transcribego.png"
import basePump from "@/public/images/projects/basepump.png"

type Copy = Record<Lang, string>

export type Project = {
  id: string
  name: string
  year: number
  href: string
  image: StaticImageData
  body: Copy
  detail?: Copy
  stack: string
}

export const experiments = [
  {
    id: "pietro",
    name: "pietro",
    year: 2026,
    href: "https://github.com/LucaCevasco/pietro-computer",
    image: pietro,
    intro: {
      en: "Pietro is somewhere between a Tamagotchi and a Lovecraft creature. You can talk to him.",
      es: "Pietro es una mezcla de Tamagotchi y criatura de Lovecraft con la que podés conversar.",
    },
    body: {
      en: "Pietro lives on an e-paper screen about the size of a watch face. Say his name and he wakes up for a chat. He has a few tentacles and just one eye, but you can tell from his expression when he’s listening and when he’s thinking about what to say.",
      es: "Pietro vive en una pantalla de tinta electrónica del tamaño de un reloj. Lo llamás por su nombre, se despierta y podés charlar con él. Tiene unos cuantos tentáculos y un solo ojo, pero con mirarle la cara ya sabés si te está escuchando o si se quedó pensando qué contestar.",
    },
    stack: "C · ESP32-S3 · ESP-IDF · ESP-SR · OpenAI",
  },
  {
    id: "meme-garden",
    name: "meme garden",
    year: 2026,
    href: "https://github.com/LucaCevasco/MemeGarden",
    image: garden,
    preview: "/images/projects/meme-garden-world.webp",
    intro: {
      en: "In Meme Garden, ideas have family trees. You can follow a rule from one agent to the next and see how it changes along the way.",
      es: "En Meme Garden las ideas tienen árbol genealógico. Podés seguir una regla de un agente a otro y ver cómo cambia en el camino.",
    },
    body: {
      en: "“Share food with a hungry neighbor” is one of the ideas that can spread through this simulation. Agents pick up rules from each other, sometimes with a slight change. Occasionally two rules get mixed together.",
      es: "«Compartí comida con un vecino que tenga hambre» es una de las ideas que pueden circular en esta simulación. Los agentes aprenden reglas de sus vecinos, a veces con algún cambio. Cada tanto se mezclan dos reglas.",
    },
    detail: {
      en: "That’s how one agent ended up with “attack your allies”. Its two parent rules were “share with allies” and “attack strangers”.",
      es: "Así apareció «atacá a tus aliados». Si seguís la rama hacia atrás, encontrás las dos reglas de las que salió: «compartí con tus aliados» y «atacá a los extraños».",
    },
    stack: "Rust · WebAssembly · Ratatui",
  },
  {
    id: "silk-monad",
    name: "silk monad",
    year: 2026,
    href: "https://github.com/zero-point-module/silk-monad",
    image: silkMonad,
    intro: {
      en: "Marco, a Venetian trader, and Chen, a jade merchant, are haggling over prices on the Silk Road. Both are bots in Minecraft.",
      es: "Marco, un veneciano, y Chen, un comerciante de jade, regatean en la Ruta de la Seda. Los dos son bots de Minecraft.",
    },
    body: {
      en: "The merchants on this stretch of the Silk Road in Minecraft are AI agents. Each has a personality, a wallet and goods to sell. You can watch them haggle over silk, spices and jade without ever joining the conversation.",
      es: "En esta versión de la Ruta de la Seda en Minecraft, cada mercader es un agente de IA con su propia personalidad, una billetera y mercadería para vender. Podés quedarte mirando cómo negocian el precio de la seda, las especias o el jade sin intervenir en la conversación.",
    },
    detail: {
      en: "When they settle on a price, the goods change hands as ERC-20 tokens on the Monad testnet.",
      es: "Cuando cierran un trato, la mercadería cambia de manos en forma de tokens ERC-20 en la red de prueba de Monad.",
    },
    stack: "Minecraft · Mineflayer · Mindcraft-CE · Viem · Solidity · Monad",
  },
] as const satisfies readonly (Project & { intro: Copy; preview?: string })[]

export type ExperimentId = typeof experiments[number]["id"]

export const products: Project[] = [
  {
    id: "transcribeme",
    name: "TranscribeMe",
    year: 2022,
    href: "https://ratherlabs.com/portfolio/transcribeme",
    image: transcribeMe,
    body: {
      en: "Forward a voice note to a contact on WhatsApp or Telegram and get the text back in the same chat. I worked on transcription and automatic summaries. We won the La Nación + Visa innovation award in 2023.",
      es: "Le reenviás un audio a un contacto de WhatsApp o Telegram y te devuelve el texto en el mismo chat. Trabajé en la transcripción y los resúmenes automáticos. En 2023 ganamos el premio a la innovación de La Nación y Visa.",
    },
    detail: {
      en: "Over 2 million users and 30 million transcripts.",
      es: "Más de 2 millones de usuarios y 30 millones de transcripciones.",
    },
    stack: "Python · WhatsApp API · Telegram API · AWS Lambda",
  },
  {
    id: "ping",
    name: "Ping",
    year: 2022,
    href: "https://www.letsping.com/",
    image: ping,
    body: {
      en: "A dollar account for people getting paid from abroad. I led the React Native build, from native modules to release automation. The app brought invoicing, wire transfers, crypto conversion and an international card into one place.",
      es: "Una cuenta en dólares para quienes cobran del exterior. Lideré el desarrollo en React Native, desde los módulos nativos hasta la automatización de las publicaciones. La app reunía facturación, transferencias, conversión de cripto y una tarjeta internacional.",
    },
    detail: { en: "Y Combinator, summer 2022.", es: "Y Combinator, generación S22." },
    stack: "React Native · TypeScript · GitHub Actions",
  },
  {
    id: "tao-bridge",
    name: "TAO Bridge",
    year: 2024,
    href: "https://ratherlabs.com/portfolio/tao-bridge",
    image: bridge,
    body: {
      en: "The first bridge between Bittensor and MultiversX. Its contracts let people use their TAO as wTAO for lending and liquid staking on MultiversX.",
      es: "El primer puente entre Bittensor y MultiversX. Sus contratos permiten usar TAO en forma de wTAO para préstamos y staking líquido en MultiversX.",
    },
    detail: { en: "$10 million moved in the first hour.", es: "10 millones de dólares transferidos en la primera hora." },
    stack: "Solidity · Bittensor · MultiversX",
  },
  {
    id: "transcribego",
    name: "TranscribeGo",
    year: 2023,
    href: "https://transcribego.com/es",
    image: transcribeGo,
    body: {
      en: "Transcripts, translations and subtitles in over 90 languages, from a file or a link. I built the checkout and the integrations.",
      es: "Transcripciones, traducciones y subtítulos en más de 90 idiomas a partir de un archivo o un enlace. Hice el flujo de pago y las integraciones.",
    },
    stack: "Next.js · Python · AWS Lambda · MongoDB",
  },
  {
    id: "basepump",
    name: "BasePump",
    year: 2024,
    href: "https://ratherlabs.com/portfolio/basepump",
    image: basePump,
    body: {
      en: "A way to launch tokens on Base without a presale. A bonding curve sets the price until liquidity moves automatically to Uniswap V2. Aileen answers questions about on-chain activity.",
      es: "Una forma de lanzar tokens en Base sin preventa. Una curva fija el precio hasta que la liquidez migra automáticamente a Uniswap V2. Aileen responde preguntas sobre lo que pasa en la red.",
    },
    stack: "Solidity · Base · The Graph · Chainlink · Uniswap V2 · Next.js",
  },
]

export const otherProjects = [
  {
    name: "Soundit",
    stack: "Solidity · Web3",
    en: "A decentralized social network for sharing audio.",
    es: "Una red social descentralizada para compartir audio.",
  },
  {
    name: "Cuéntalo",
    stack: "TypeScript · Mobile",
    en: "An anonymous Q&A app for young people.",
    es: "Una app de preguntas y respuestas anónimas para jóvenes.",
  },
  {
    name: "AI fine-tuning · medical",
    stack: "Python · ML",
    en: "Fine-tuned a model to draft discharge summaries for a medical center.",
    es: "Ajusté un modelo para redactar epicrisis en un centro médico.",
  },
]
