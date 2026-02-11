/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6",
        secondary: "#2b8cee",
        "background-light": "#F8FAFC",
        "background-dark": "#0F172A",
        sos: "#EF4444",
        "card-light": "#FFFFFF",
        "card-dark": "#1E293B",
        "surface-light": "#FFFFFF",
        "surface-dark": "#1F2937",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        display: ["Inter", "sans-serif"],
        sf: ["SF Pro Display", "Inter", "sans-serif"],
        lexend: ["Lexend", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "1rem",
        "lg": "1.25rem",
        "xl": "1.5rem",
        "2xl": "2rem",
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'premium': '0 10px 30px -5px rgba(43, 140, 238, 0.1)',
        'ios': '0 8px 20px -4px rgba(0, 0, 0, 0.08)',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
