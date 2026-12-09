import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#B91925",
          "red-dark": "#9F1C21",
          "red-halftone": "#B51F28",
          yellow: "#F7BF36",
          cream: "#FFF7E8",
          card: "#FFF5E4",
          pink: "#CD5056",
          ink: "#292323",
          purple: "#5B2468",
        },
      },
      fontFamily: {
        sans: ["var(--font-nunito)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-quicksand)", "ui-sans-serif", "system-ui", "sans-serif"],
        impact: [
          "var(--font-thesead, var(--font-quicksand))",
          "var(--font-quicksand)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        script: ["var(--font-script)", "cursive"],
      },
      maxWidth: {
        content: "72rem",
      },
      boxShadow: {
        product: "0 22px 44px -28px rgba(41, 35, 35, 0.45)",
        "product-hover": "0 30px 54px -26px rgba(41, 35, 35, 0.5)",
      },
      dropShadow: {
        float: "0 18px 18px rgba(41, 35, 35, 0.28)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;
