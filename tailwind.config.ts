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
        iconic: "#ffa620",
        "iconic-hover": "#ff8800",
        iconic2: "#422800",
        "brown-text": "#462d22",
        "light-peach": "#FFF6E8",
        "peach-card": "#ffeede",
        "text-light": "#ffdebe",
        border: "hsl(0, 0%, 89.8%)",
      },
      fontFamily: {
        sans: ['Vazir', 'Tahoma', 'Arial', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;

