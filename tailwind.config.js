/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        mco: {
          void: "#140103",
          deep: "#1F0206",
          burgundy: "#2B0308",
          crimson: "#4A0610",
          accent: "#C8102E",
          glow: "#E01E37",
          cream: "#F3EDE4",
          body: "#EDE4E4",
        },
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
      },
      fontFamily: {
        arabic: ["Cairo", "Tajawal", "sans-serif"],
        tajawal: ["Tajawal", "Cairo", "sans-serif"],
        display: ["Anton", "Oswald", "sans-serif"],
        oswald: ["Oswald", "Anton", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
