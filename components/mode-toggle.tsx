"use client"

import * as React from "react"
import { useTheme } from "next-themes"

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  const dark = resolvedTheme === "dark"

  return (
    <button
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="kbd px-1 py-0.5 hover:text-foreground transition-colors"
      aria-label="toggle theme"
    >
      {/* the resolved theme is unknown until hydration */}
      [{mounted ? (dark ? "dark" : "light") : "theme"}]
    </button>
  )
}
