"use client";

import * as React from "react";

/**
 * Minimal theme provider.
 *
 * Why not `next-themes`: it renders its no-flash `<script>` from inside a client
 * component, and React 19 logs "Encountered a script tag while rendering React
 * component" for it on every page. The script is only useful during SSR anyway,
 * so it now lives in the server-rendered `<head>` (see `[locale]/layout.tsx`)
 * and this provider just mirrors that state on the client.
 */

type Theme = "light" | "dark" | "system";
type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "theme";
const MEDIA = "(prefers-color-scheme: dark)";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: ResolvedTheme;
  systemTheme: ResolvedTheme;
  themes: Theme[];
};

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

function readSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia(MEDIA).matches ? "dark" : "light";
}

function readStoredTheme(fallback: Theme): Theme {
  if (typeof window === "undefined") return fallback;
  try {
    return (localStorage.getItem(STORAGE_KEY) as Theme | null) ?? fallback;
  } catch {
    return fallback;
  }
}

/** Mirrors what the head script already did before first paint. */
function applyTheme(resolved: ResolvedTheme) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(resolved);
  root.style.colorScheme = resolved;
}

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  /** Accepted for parity with the previous API; the class strategy is fixed. */
  attribute?: "class";
  enableSystem?: boolean;
  disableTransitionOnChange?: boolean;
};

export function ThemeProvider({
  children,
  defaultTheme = "system",
  disableTransitionOnChange = false,
}: ThemeProviderProps) {
  // Lazy initialisers run with `window` available during hydration, so the
  // first client render already agrees with the pre-paint script — no flash and
  // no hydration mismatch (none of this state is rendered into markup).
  const [theme, setThemeState] = React.useState<Theme>(() =>
    readStoredTheme(defaultTheme)
  );
  const [systemTheme, setSystemTheme] =
    React.useState<ResolvedTheme>(readSystemTheme);

  React.useEffect(() => {
    const query = window.matchMedia(MEDIA);
    const onChange = () => setSystemTheme(readSystemTheme());
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const resolvedTheme: ResolvedTheme =
    theme === "system" ? systemTheme : theme;

  React.useEffect(() => {
    applyTheme(resolvedTheme);
  }, [resolvedTheme]);

  // Keep tabs in sync.
  React.useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      setThemeState((event.newValue as Theme | null) ?? defaultTheme);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [defaultTheme]);

  const setTheme = React.useCallback(
    (next: Theme) => {
      let restore: (() => void) | undefined;

      if (disableTransitionOnChange) {
        const style = document.createElement("style");
        style.appendChild(
          document.createTextNode(
            "*,*::before,*::after{transition:none!important}"
          )
        );
        document.head.appendChild(style);
        restore = () => {
          void window.getComputedStyle(document.body).opacity;
          window.setTimeout(() => style.remove(), 1);
        };
      }

      setThemeState(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* storage can be blocked (private mode) — the in-memory theme still applies */
      }
      restore?.();
    },
    [disableTransitionOnChange]
  );

  const value = React.useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      resolvedTheme,
      systemTheme,
      themes: ["light", "dark", "system"],
    }),
    [theme, setTheme, resolvedTheme, systemTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside <ThemeProvider>");
  }
  return context;
}
