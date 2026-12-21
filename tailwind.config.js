/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F3EADB",
        alabaster: "#FAF6EE",
        forest: "#2D493B",
        forestDeep: "#1B2E24",
        bodyInk: "#1E3228",
        coralInk: "#1A2B22",
        forestMuted: "#4A6557",
        coral: "#FF7F50",
        coralDeep: "#C94D24",
        hairline: "rgba(45, 73, 59, 0.14)",
      },
      fontFamily: {
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
