/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FBFBF9",
        surface: "#FFFFFF",
        subtle: "#F3F2EE",
        line: "#E6E4DF",
        ink: "#111113",
        stone: "#5C5A55",
        klein: "#0038FF",
      },
      fontFamily: {
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        gallery: "0 1px 2px rgba(17,17,19,0.04), 0 8px 28px -14px rgba(17,17,19,0.08)",
        "gallery-lg": "0 2px 6px rgba(17,17,19,0.05), 0 22px 54px -22px rgba(17,17,19,0.16)",
      },
    },
  },
  plugins: [],
};
