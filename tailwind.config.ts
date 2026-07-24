import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary — sampled from the Brilientia logo & banner
        "brilian-blue": "#0858B0",
        "deep-ocean": "#003A70",
        "royal-depth": "#0A4A8C",
        // Secondary / tints
        "ice-halo": "#E8F0F8",
        "frost-white": "#F4F9FD",
        "aqua-ribbon": "#C9EEF6",
        // Accent — Brilliant Lime max 1–2 uses per screen
        "brilliant-lime": "#F5F78E",
        "champion-gold": "#F2C94C",
        "butter-yellow": "#F7E08F",
        // Neutrals
        "navy-ink": "#14243A",
        "slate-soft": "#5A6B82",
        mist: "#D7E0EA",
        // Semantic status badges
        status: {
          "pending-fg": "#D97706",
          "pending-bg": "#FEF3C7",
          "approved-fg": "#15803D",
          "approved-bg": "#DCFCE7",
          "ongoing-fg": "#0858B0",
          "ongoing-bg": "#E8F0F8",
          "finished-fg": "#5A6B82",
          "finished-bg": "#EEF2F6",
          "rejected-fg": "#B91C1C",
          "rejected-bg": "#FEE2E2",
        },
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        sans: ["var(--font-jakarta)", "sans-serif"],
        accent: ["var(--font-playfair)", "serif"],
      },
      borderRadius: {
        card: "16px",
        "card-sm": "12px",
      },
      boxShadow: {
        soft: "0 8px 24px rgba(8, 88, 176, 0.10)",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, #0A4A8C 0%, #0858B0 45%, #1B74D4 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
