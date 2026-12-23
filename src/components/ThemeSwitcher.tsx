import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export type ThemeId = "navy" | "forest" | "plum";

interface ThemeOption {
  readonly id: ThemeId;
  readonly short: string;
  readonly label: string;
  readonly primary: string;
  readonly accent: string;
}

const THEMES: readonly ThemeOption[] = [
  {
    id: "navy",
    short: "Navy",
    label: "Navy & Sandal theme",
    primary: "#1B274A",
    accent: "#F38C2B",
  },
  {
    id: "forest",
    short: "Forest",
    label: "Forest & Coral theme",
    primary: "#2D493B",
    accent: "#FF7F50",
  },
  {
    id: "plum",
    short: "Plum",
    label: "Velvet Plum & Gold theme",
    primary: "#6B587C",
    accent: "#F3BF4C",
  },
];

const STORAGE_KEY = "priyanka-portfolio-theme";

function getInitialTheme(): ThemeId {
  if (typeof window === "undefined") return "forest";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "navy" || saved === "forest" || saved === "plum") {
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
      if (next && next !== theme) setTheme(next);
    };
    window.addEventListener("portfolio-theme-change", onThemeSync);
    return () => window.removeEventListener("portfolio-theme-change", onThemeSync);
  }, [theme]);

  return (
    <div
      role="group"
      aria-label="Color theme switcher"
      className={`inline-flex items-center gap-0.5 rounded-full border border-hairline bg-alabaster/90 backdrop-blur-md p-0.5 sm:p-1 shadow-[0_10px_28px_-12px_rgba(0,0,0,0.28)] shrink-0 ${className}`}
    >
      {THEMES.map((opt) => {
        const active = theme === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            title={opt.label}
            aria-label={opt.label}
            aria-pressed={active}
            onClick={() => setTheme(opt.id)}
            className={`relative inline-flex items-center gap-1 sm:gap-1.5 rounded-full px-2 py-1 sm:px-2.5 font-mono text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.04em] whitespace-nowrap transition-colors ${
              active ? "text-coralInk font-semibold" : "text-forestMuted hover:text-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId="theme-switcher-pill"
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
                className="absolute inset-0 rounded-full bg-coral shadow-[0_0_12px_color-mix(in_srgb,var(--accent-primary)_45%,transparent)]"
              />
            )}
            <span
              aria-hidden="true"
              className="relative z-10 h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full border border-black/15 shrink-0"
              style={{
                background: `linear-gradient(135deg, ${opt.primary} 50%, ${opt.accent} 50%)`,
              }}
            />
            <span className="relative z-10">{opt.short}</span>
          </button>
        );
      })}
    </div>
  );
}
