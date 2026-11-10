import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{json,md,mdx}",
  ],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-elevated": "var(--bg-elevated)",
        surface: "var(--surface)",
        "surface-hover": "var(--surface-hover)",
        border: "var(--border)",
        text: "var(--text)",
        "text-muted": "var(--text-muted)",
        "text-faint": "var(--text-faint)",
        accent: "var(--accent)",
        "accent-strong": "var(--accent-strong)",
        "accent-contrast": "var(--accent-contrast)",
        "steel-bg": "var(--steel-bg)",
        "steel-surface": "var(--steel-surface)",
        "steel-border": "var(--steel-border)",
      },
      borderRadius: {
        pill: "999px",
        card: "24px",
        img: "20px",
        chip: "12px",
      },
      boxShadow: {
        dark: "0 20px 60px rgba(0,0,0,0.45)",
        light: "0 20px 50px rgba(20,20,20,0.10)",
        glow: "0 0 40px rgba(255,106,26,0.35)",
        "glow-sm": "0 0 20px rgba(255,106,26,0.25)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        bengali: ["var(--font-bengali)", "sans-serif"],
      },
      maxWidth: {
        content: "1240px",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;

