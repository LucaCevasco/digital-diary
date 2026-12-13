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
      en: "I built a digital pet with an e-paper display. It recognizes its name and responds by voice.",
      es: "Diseñé una mascota digital con una pantalla de tinta electrónica. Reconoce su nombre y responde en voz alta.",
    },
    body: {
      en: "I wanted to be able to talk to Pietro without repeating his name before every question. After each reply, he keeps listening for a few seconds.",
      es: "Quería poder hablar con Pietro sin repetir su nombre antes de cada pregunta. Por eso, después de responder, sigue escuchando unos segundos.",
    },
    detail: {
      en: "I couldn’t find a ready-made model that recognized “Pietro”, so I used 3 MB of flash to run speech recognition on the chip itself.",
      es: "Como no encontré un modelo de activación para «Pietro», usé 3 MB de memoria flash para ejecutar el reconocimiento de voz en el propio chip.",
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
      en: "I built a simulation where agents learn from each other. I wanted to see how food shortages affect cooperation.",
      es: "Programé una simulación en la que los agentes aprenden unos de otros. Quería ver cómo cambia la cooperación cuando escasea la comida.",
    },
    body: {
      en: "In one run, agent 119 learned to share energy from agent 19. Just 24 steps later, 119 shared energy with 19.",
      es: "En una de las pruebas, el agente 119 aprendió del 19 a compartir energía. 24 pasos después, el 119 le dio energía al 19.",
    },
    detail: {
      en: "You can trace each rule back to its origins. In one case, “share with allies” combined with “attack strangers” to produce “attack allies”.",
      es: "Podés rastrear el origen de cada regla. En un caso, la combinación de «compartir con aliados» y «atacar a extraños» dio como resultado «atacar a aliados».",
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
      en: "I built a market in Minecraft where bots negotiate the price of silk, spices and jade.",
      es: "Armé un mercado en Minecraft donde los bots negocian el precio de la seda, las especias y el jade.",
    },
    body: {
      en: "I used the Silk Road as the setting. Each bot has its own wallet and goods to sell. When two bots agree on a price, the buyer pays the seller on the Monad testnet.",
      es: "Me basé en la Ruta de la Seda para armar el mercado. Cada bot tiene su billetera y algo para vender. Cuando dos se ponen de acuerdo en el precio, el comprador le paga al vendedor en la red de prueba de Monad.",
    },
    detail: {
      en: "I wanted to see how long payments would take if lots of bots traded at once.",
      es: "Quería ver cuánto tardaban los pagos si muchos bots compraban y vendían a la vez.",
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
