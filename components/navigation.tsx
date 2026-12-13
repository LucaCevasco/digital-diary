"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import type { Lang } from "@/lib/i18n"
import { ModeToggle } from "./mode-toggle"
import { LangToggle } from "./lang-toggle"

type Route = { href: string; label: string; key: string }

const routes: Route[] = [
  { href: "/", label: "home", key: "h" },
  { href: "/blog", label: "blog", key: "b" },
  { href: "/me", label: "me", key: "m" },
]

function breadcrumb(pathname: string) {
  if (pathname === "/") return "~/tlzip"
  return `~/tlzip${pathname}`
}

const isActive = (href: string, pathname: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href)

export default function Navigation({ lang }: { lang: Lang }) {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      // Don't hijack when typing in inputs / contenteditable
      const target = e.target as HTMLElement | null
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const match = routes.find(r => r.key === e.key.toLowerCase())
      if (match) {
        e.preventDefault()
        router.push(match.href)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [router])

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/90">
      <div className="page-width flex h-12 items-center gap-4 font-mono text-xs">
        <Link href="/" className="flex min-w-0 items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <span className="text-accent">●</span>
          <span className="truncate">{breadcrumb(pathname)}</span>
        </Link>

        <nav className="ml-auto hidden shrink-0 md:flex items-center gap-1">
          {routes.map(r => {
            const active = isActive(r.href, pathname)
            return (
              <Link
                key={r.href}
                href={r.href}
                aria-current={active ? "page" : undefined}
                className={cn("kbd px-2 py-1 transition-colors", !active && "hover:text-foreground")}
                data-active={active || undefined}
              >
                [<b>{r.key}</b>]{r.label.slice(1)}
              </Link>
            )
          })}
          <span className="opacity-40 px-1">·</span>
          <LangToggle lang={lang} />
          <ModeToggle />
        </nav>

        <button
          onClick={() => setOpen(o => !o)}
          className="ml-auto h-10 shrink-0 md:hidden text-muted-foreground hover:text-accent"
          aria-label="toggle menu"
          aria-expanded={open}
        >
          [{open ? "x" : "≡"}]
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-border bg-background">
          <div className="page-width py-3 flex flex-col gap-1 font-mono text-sm">
            {routes.map(r => {
              const active = isActive(r.href, pathname)
              return (
                <Link
                  key={r.href}
                  href={r.href}
                  onClick={() => setOpen(false)}
                  className={cn("kbd py-2 transition-colors", !active && "hover:text-foreground")}
                  data-active={active || undefined}
                >
                  [<b>{r.key}</b>]{r.label.slice(1)}
                </Link>
              )
            })}
            <div className="flex items-center gap-3 pt-3 border-t border-border mt-1">
              <LangToggle lang={lang} />
              <ModeToggle />
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
