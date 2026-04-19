import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        mist: "#e2e8f0",
        coral: "#ff6b6b",
        sea: "#4ecdc4",
        sun: "#ffe66d"
      },
      boxShadow: {
        glow: "0 10px 40px rgba(15, 23, 42, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;