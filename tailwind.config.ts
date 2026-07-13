import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0E14",
        panel: "#121826",
        "panel-light": "#1A2233",
        indigo: "#6C5CE7",
        teal: "#2DD4BF",
        amber: "#F5A623",
        mist: "#8B93A7",
        paper: "#E7EAF3",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        blueprint:
          "linear-gradient(rgba(108,92,231,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(108,92,231,0.08) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(circle at center, rgba(108,92,231,0.25) 0%, rgba(11,14,20,0) 65%)",
      },
      backgroundSize: {
        blueprint: "44px 44px",
      },
      boxShadow: {
        "glow-indigo": "0 0 40px rgba(108,92,231,0.4)",
        "glow-teal": "0 0 40px rgba(45,212,191,0.35)",
        "glow-amber": "0 0 40px rgba(245,166,35,0.35)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};

export default config;
