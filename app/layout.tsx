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
  description: "luca cevasco — software experiments and essays on books, history and machines.",
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
}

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
              <div className="page-width flex flex-wrap items-center gap-4 py-5 text-xs text-muted-foreground">
                <a href="/me" className="mr-auto hover:text-accent">tlzip {t(lang).by} luca cevasco</a>
                <a href="/feed.xml" className="hover:text-accent">rss</a>
                <a href="https://github.com/LucaCevasco" className="hover:text-accent">github</a>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
