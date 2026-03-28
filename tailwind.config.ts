import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx,scss,css}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#006FEE",
        black1: "#0F1117",
        secondary: "#D6D6DE",
        success: "#1AAB12",
        error: "#EA2222",
        accent: "#1364FF",
        warm: {
          50: "#FFFBF5",
          100: "#FFF5E8",
          200: "#FFECD1",
          800: "#3D2E1A",
          accent: "#E8930C",
        },
        "dark-bg": "#0C0F18",
        "dark-card": "#1C2030",
        "dark-card-from": "#1A1F2B",
        "dark-card-to": "#0E1219",
        "dark-border": "#2D3348",
        "error-bg": "#FDE9E9",
        "error-dark": "#873135",
        muted: {
          DEFAULT: "#5C5A56",
          dark: "#A3A09B",
          light: "#88857F",
          border: "#2E4666",
        },
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
