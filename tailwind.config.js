/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        velvet: "#070709",
        bone: "#F2EFE9",
        stone: "#B0ABA2",
        amber: "#FF3B00",
        hairline: "rgba(242, 239, 233, 0.09)",
      },
      fontFamily: {
        display: ['"Syne"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        body: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
