import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f7f4",
          100: "#d9ece2",
          200: "#b5d9c7",
          300: "#85bea5",
          400: "#5a9f82",
          500: "#3a8268",
          600: "#2b6853",
          700: "#245444",
          800: "#1f4437",
          900: "#1b382e",
          950: "#0e1f1a",
        },
        accent: {
          50: "#fdf8ef",
          100: "#f9ecd4",
          200: "#f3d6a7",
          300: "#ebb971",
          400: "#e49b42",
          500: "#dd832a",
          600: "#ce6920",
          700: "#ab4f1c",
          800: "#893f1e",
          900: "#70351b",
          950: "#3c190b",
        },
        neutral: {
          50: "#f7f7f6",
          100: "#e5e4e2",
          200: "#cac8c5",
          300: "#a8a5a0",
          400: "#8a8680",
          500: "#706c66",
          600: "#595651",
          700: "#494642",
          800: "#3d3b38",
          900: "#353331",
          950: "#1a1918",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
