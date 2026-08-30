import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050509",
        card: {
          DEFAULT: "#0D0D14",
          hover: "#141420",
          elevated: "#181826",
          border: "#222234",
        },
        brand: {
          red: "#E50920",
          accent: "#FF3045",
          glow: "rgba(229, 9, 32, 0.25)",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#A5A5B0",
          muted: "#6B6B7A",
        },
        status: {
          success: "#22C55E",
          warning: "#F59E0B",
          danger: "#EF4444",
          blue: "#3B82F6",
          purple: "#A855F7",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.5)",
        glow: "0 0 25px -5px rgba(229, 9, 32, 0.4)",
        "glow-lg": "0 0 45px -5px rgba(229, 9, 32, 0.5)",
        "glow-green": "0 0 25px -5px rgba(34, 197, 94, 0.4)",
        "glow-amber": "0 0 25px -5px rgba(245, 158, 11, 0.4)",
        "glow-blue": "0 0 25px -5px rgba(59, 130, 246, 0.4)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow": "radial-gradient(circle at 50% 20%, rgba(229, 9, 32, 0.18) 0%, rgba(5, 5, 9, 0) 70%)",
        "card-gradient": "linear-gradient(180deg, rgba(20, 20, 32, 0.6) 0%, rgba(13, 13, 20, 0.8) 100%)",
      },
      animation: {
        pulseSlow: "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        ripple: "ripple 2s linear infinite",
        shimmer: "shimmer 2.5s infinite linear",
      },
      keyframes: {
        ripple: {
          "0%": { transform: "scale(0.8)", opacity: "1" },
          "100%": { transform: "scale(2.4)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
