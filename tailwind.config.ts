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
        black1: "#010610",
        secondary: "#D6D6DE",
        success: "#1AAB12",
        error: "#EA2222",
        accent: "#1364FF",
        "dark-bg": "#010814",
        "dark-card-from": "#1E242D",
        "dark-card-to": "#0B111B",
        "dark-border": "#373C53",
        "error-bg": "#FDE9E9",
        "error-dark": "#873135",
        muted: {
          DEFAULT: "#5C6069",
          dark: "#9CA3AF",
          light: "#86898E",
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
