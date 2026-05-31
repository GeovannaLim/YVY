import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#080c08",
          2: "#0d120d",
          3: "#111811",
          4: "#161e16",
        },
        border: {
          DEFAULT: "#1e2a1e",
          2: "#253025",
        },
        moss: {
          DEFAULT: "#2d4a2d",
          2: "#3a5c3a",
        },
        yvy: {
          green: "#4ade80",
          green2: "#22c55e",
          green3: "#16a34a",
          offwhite: "#e8ede6",
          stone: "#8a9488",
          stone2: "#6b7569",
        },
      },
      fontFamily: {
        mono: ["'DM Mono'", "monospace"],
        display: ["'Syne'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
