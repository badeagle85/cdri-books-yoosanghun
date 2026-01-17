/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Noto Sans KR"],
      },
      colors: {
        primary: "#4880EE",
        red: "#E84118",
        gray: "#DADADA",
        "gray-border": "#D2D6DA",
        "light-gray": "#F2F4F6",
        white: "#FFFFFF",
        black: "#222222",
        custom: {
          primary: "#353C49",
          secondary: "#6D7582",
          subtitle: "#8D94A0",
        },
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.2s ease-out",
      },
    },
  },
  plugins: [],
};
