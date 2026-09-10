"use client"

import { useRouter } from "next/navigation"
import { LANG_COOKIE, LANGS, type Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export function LangToggle({ lang }: { lang: Lang }) {
  const router = useRouter()

  function pick(next: Lang) {
    document.cookie = `${LANG_COOKIE}=${next};path=/;max-age=31536000;samesite=lax`
    router.refresh() // pages read the cookie on the server
  }

  return (
    <span className="inline-flex items-center" role="group" aria-label="language">
      {LANGS.map(l => (
        <button
          key={l}
          onClick={() => pick(l)}
          aria-pressed={l === lang}
          className={cn(
            "kbd px-1 py-0.5 transition-colors",
            // the inverted block is reserved for "where am i" in the nav
            l === lang ? "text-accent" : "hover:text-foreground"
          )}
        >
          [{l}]
        </button>
      ))}
    </span>
  )
}
