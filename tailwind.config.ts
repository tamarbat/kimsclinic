import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f2fbf5",
          100: "#ddf4e4",
          200: "#bfe8cc",
          300: "#93d6ac",
          400: "#5fbc85",
          500: "#3aa166",
          600: "#2c8252",
          700: "#246845",
          800: "#1f5339",
          900: "#1b4531",
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(15, 80, 53, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
