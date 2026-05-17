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
        background: "#FFFDFB",
        softPink: "#F8D7DA",
        rosePink: "#E8B4B8",
        accent: "#C97B84",
        gold: "#D4A853",
        deepMaroon: "#7B1F2E",
        text: "#2B2B2B",
      },
      fontFamily: {
        playfair: ['var(--font-playfair)'],
        poppins: ['var(--font-poppins)'],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
