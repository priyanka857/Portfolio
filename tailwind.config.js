/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      screens: {
        xs: "375px",
      },
      colors: {
        cream: "var(--bg-primary)",
        alabaster: "var(--bg-card)",
        ink: "var(--text-primary)",
        forest: "var(--accent-secondary)",
        forestDeep: "var(--surface-deep)",
        bodyInk: "var(--body-ink)",
        coralInk: "var(--on-accent)",
        forestMuted: "var(--text-secondary)",
        coral: "var(--accent-primary)",
        coralDeep: "var(--accent-text)",
        onSecondary: "var(--on-secondary)",
        hairline: "var(--hairline)",
      },
      fontFamily: {
        serif: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Space Grotesk"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
