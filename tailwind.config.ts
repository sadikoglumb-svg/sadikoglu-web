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
        // Lacivert / altın / taş paleti
        navy: {
          DEFAULT: "#000B3B",
          light: "#1D284C",
          dark: "#000830",
        },
        dark: {
          DEFAULT: "#000B3B",
          mid: "#1D284C",
          border: "#2E3A63",
        },
        gold: {
          DEFAULT: "#C8A000",
          light: "#DDB92B",
          dark: "#A68500",
        },
        stone: {
          DEFAULT: "#F9F6ED",
          line: "#D9D2BC",
          card: "#EDE8D8",
        },
        ink: {
          DEFAULT: "#0E1020",
          soft: "#3A3E4E",
          muted: "#4A4E5E",
        },
        offwhite: "#F9F6ED",
        muted: "#B9BDCC",
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
        serif: ["Poppins", "system-ui", "sans-serif"],
        label: ["Arimo", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
