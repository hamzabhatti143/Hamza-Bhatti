import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        sans:    ["var(--font-outfit)", "sans-serif"],
        body:    ["var(--font-outfit)", "sans-serif"],
        mono:    ["var(--font-space-mono)", "monospace"],
      },
      colors: {
        // ── Design-system tokens (CSS-variable driven, Emerald / Paper) ──
        bg:    "var(--bg)",
        ink:   "var(--ink)",
        mute:  "var(--mute)",
        a:     "var(--a)",
        b:     "var(--b)",
        c:     "var(--c)",
        glass: "var(--glass)",
        line:  "var(--line)",
        // ── Legacy accent kept until Phase-2 component restyle ──
        accent: {
          DEFAULT: "#c8a96e",
          light:   "#dfc08a",
          dark:    "#a8893e",
        },
      },
      animation: {
        "fade-up":     "fadeUp 0.8s ease forwards",
        "fade-in":     "fadeIn 1s ease forwards",
        "slide-in":    "slideIn 0.6s ease forwards",
        "char-reveal": "charReveal 0.05s ease forwards",
      },
      keyframes: {
        fadeUp:     { "0%": { opacity: "0", transform: "translateY(30px)" },  "100%": { opacity: "1", transform: "translateY(0)" } },
        fadeIn:     { "0%": { opacity: "0" },                                   "100%": { opacity: "1" } },
        slideIn:    { "0%": { opacity: "0", transform: "translateX(-20px)" }, "100%": { opacity: "1", transform: "translateX(0)" } },
        charReveal: { "0%": { opacity: "0", transform: "translateY(10px)" },  "100%": { opacity: "1", transform: "translateY(0)" } },
      },
    },
  },
  plugins: [],
};
export default config;
