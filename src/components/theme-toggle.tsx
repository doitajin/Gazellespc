"use client"

import * as React from "react"
import { useTranslations } from "next-intl"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { AnimatePresence, motion } from "framer-motion"
import { THESIS_DURATION, THESIS_EASE } from "@/lib/motion"

import { Button } from "@/components/ui/button"

/**
 * Render an opaque placeholder until the client has resolved the theme so the
 * server and first client paint produce identical markup. Without this the
 * Sun/Moon swap on click triggers a hydration mismatch (server has no theme,
 * client resolves to light/dark on first paint).
 */
function ThemeIconFallback() {
  return (
    <span className="inline-flex" aria-hidden style={{ opacity: 0 }}>
      <Sun className="h-[1.2rem] w-[1.2rem]" />
    </span>
  )
}

export function ThemeToggle() {
  const t = useTranslations('A11y')
  const { setTheme, resolvedTheme } = useTheme()
  // `mounted` flips to true after the first client commit. Until then, render
  // the fallback so SSR markup matches the very first client render.
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted && resolvedTheme === "dark"
  const next = isDark ? "light" : "dark"

  const toggleTheme = () => {
    setTheme(next)
  }

  const iconTransition = { duration: THESIS_DURATION.feedback, ease: THESIS_EASE }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={t('toggleTheme')}
      className="relative"
      // The button must be reachable before mount (keyboard users land on it
      // during SSR hydration). Disabled only the *visual* swap, not the button.
    >
      {!mounted ? (
        <ThemeIconFallback />
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="moon"
              initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
              transition={iconTransition}
              className="inline-flex"
            >
              <Moon className="h-[1.2rem] w-[1.2rem]" />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{ opacity: 0, rotate: 90, scale: 0.6 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: -90, scale: 0.6 }}
              transition={iconTransition}
              className="inline-flex"
            >
              <Sun className="h-[1.2rem] w-[1.2rem]" />
            </motion.span>
          )}
        </AnimatePresence>
      )}
    </Button>
  )
}