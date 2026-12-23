import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

export type ThemeId = "forest" | "plum";

const STORAGE_KEY = "priyanka-portfolio-theme";

function getInitialTheme(): ThemeId {
  if (typeof window === "undefined") return "forest";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "plum" || saved === "forest") {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return "forest";
}

interface ThemeSwitcherProps {
  className?: string;
}

export default function ThemeSwitcher({ className = "" }: ThemeSwitcherProps) {
  const [theme, setTheme] = useState<ThemeId>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: theme }));
  }, [theme]);

  useEffect(() => {
    const onThemeSync = (e: Event) => {
      const next = (e as CustomEvent<ThemeId>).detail;
      if ((next === "forest" || next === "plum") && next !== theme) {
        setTheme(next);
      }
    };
    window.addEventListener("portfolio-theme-change", onThemeSync);
    return () => window.removeEventListener("portfolio-theme-change", onThemeSync);
  }, [theme]);

  const isDark = theme === "plum";

  return (
    <div
      role="group"
      aria-label="Light and dark mode toggle"
      className={`inline-flex items-center gap-0.5 rounded-full border border-hairline bg-alabaster/90 backdrop-blur-md p-1 shadow-[0_10px_28px_-12px_rgba(0,0,0,0.28)] shrink-0 ${className}`}
    >
      <button
        type="button"
        aria-label="Light mode (Forest & Coral)"
        aria-pressed={!isDark}
        onClick={() => setTheme("forest")}
        className={`relative inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.05em] whitespace-nowrap transition-colors ${
          !isDark ? "text-coralInk font-semibold" : "text-forestMuted hover:text-ink"
        }`}
      >
        {!isDark && (
          <motion.span
            layoutId="mode-toggle-thumb"
            transition={{ type: "spring", stiffness: 440, damping: 32 }}
            className="absolute inset-0 rounded-full bg-coral shadow-[0_0_12px_color-mix(in_srgb,var(--accent-primary)_45%,transparent)]"
          />
        )}
        <Sun size={12} className="relative z-10 shrink-0" aria-hidden="true" />
        <span className="relative z-10">Light</span>
      </button>

      <button
        type="button"
        aria-label="Dark mode (Plum & Gold)"
        aria-pressed={isDark}
        onClick={() => setTheme("plum")}
        className={`relative inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.05em] whitespace-nowrap transition-colors ${
          isDark ? "text-coralInk font-semibold" : "text-forestMuted hover:text-ink"
        }`}
      >
        {isDark && (
          <motion.span
            layoutId="mode-toggle-thumb"
            transition={{ type: "spring", stiffness: 440, damping: 32 }}
            className="absolute inset-0 rounded-full bg-coral shadow-[0_0_12px_color-mix(in_srgb,var(--accent-primary)_45%,transparent)]"
          />
        )}
        <Moon size={12} className="relative z-10 shrink-0" aria-hidden="true" />
        <span className="relative z-10">Dark</span>
      </button>
    </div>
  );
}
