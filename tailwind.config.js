/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#050806", surface: "#0B1510", "surface-2": "#0F1D16",
        line: "rgba(160, 255, 205, 0.14)", text: "#EAF6EE", muted: "#93A89B",
        brand: "#3DDC97", mint: "#7DFFBF", teal: "#2BC4B0", lime: "#A6EF6B", warm: "#FFCF9E",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
    },
  },
  plugins: [],
}
