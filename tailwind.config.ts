import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0B3C5D",
        "light-blue": "#D9E6F2",
        black: "#000000",
        white: "#FFFFFF",
      },
    },
  },
  plugins: [],
};

export default config;
