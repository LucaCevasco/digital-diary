import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Suspense } from "react"
import Navigation from "@/components/navigation"
import { NowBar } from "@/components/now-bar"
import ThemeProvider from "@/components/theme-provider"
import { getLang } from "@/lib/lang"
import { t } from "@/lib/i18n"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: { default: "tlzip", template: "%s · tlzip" },
  description: "luca cevasco — notes on books, history and software.",
}

const buildDate = new Date().toISOString().slice(0, 10)

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const lang = await getLang()

  return (
    <html lang={lang} suppressHydrationWarning>
      <body className={`${inter.variable} ${geistMono.variable} font-mono bg-background text-foreground antialiased`}>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col">
            <Navigation lang={lang} />
            <Suspense fallback={null}>
              <NowBar lang={lang} />
            </Suspense>
            <main className="flex-1">{children}</main>
            <footer className="border-t border-border mt-16">
              <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
                <span className="text-accent">●</span>
                <span>NORMAL</span>
                <span className="opacity-40">·</span>
                <span>~/tlzip</span>
                <span className="opacity-40">·</span>
                <span>{t(lang).by} luca cevasco</span>
                <span className="opacity-40">·</span>
                <span>{buildDate}</span>
                <span className="ml-auto flex items-center gap-4">
                  <a href="/feed.xml" className="hover:text-accent transition-colors">/feed.xml</a>
                  <a href="https://github.com/LucaCevasco" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">gh</a>
                  <span>© {new Date().getFullYear()}</span>
                </span>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
