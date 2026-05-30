/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm cream paper base
        paper: {
          50: "#fbf6ee",
          100: "#f5ecd9",
          200: "#ecddbe",
          300: "#dec79b",
        },
        // Terracotta / clay — Nepali brick + earthen clay
        clay: {
          50: "#fbeee5",
          100: "#f5d7c1",
          200: "#e8a984",
          400: "#d97c4a",
          500: "#c2602f",
          600: "#a14922",
          700: "#7d3919",
          800: "#5b2912",
        },
        // Deep coffee for text + accents
        ink: {
          500: "#5a3825",
          700: "#3a2417",
          900: "#1f1410",
        },
        // Forest green accent (tea leaves / momo herb)
        leaf: {
          500: "#5a8a4a",
          600: "#456b39",
        },
        gold: {
          400: "#d9a441",
          500: "#bf8a2e",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "paper-grain":
          "radial-gradient(circle at 20% 20%, rgba(193, 96, 47, 0.08), transparent 50%), radial-gradient(circle at 80% 80%, rgba(217, 124, 74, 0.07), transparent 50%)",
        "noise":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.18'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-in": {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-up": {
          "0%": { transform: "translateY(100%)" },
          "100%": { transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        steam: {
          "0%": { opacity: "0", transform: "translateY(0) scale(1)" },
          "50%": { opacity: "0.6" },
          "100%": { opacity: "0", transform: "translateY(-40px) scale(1.5)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-in": "fade-in 0.6s ease-out forwards",
        "slide-in": "slide-in 0.3s ease-out forwards",
        "slide-up": "slide-up 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        float: "float 5s ease-in-out infinite",
        steam: "steam 3s ease-in-out infinite",
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(58, 36, 23, 0.12)",
        "soft-lg": "0 12px 40px -8px rgba(58, 36, 23, 0.18)",
        glow: "0 0 32px rgba(217, 124, 74, 0.15)",
      },
    },
  },
  plugins: [],
};
