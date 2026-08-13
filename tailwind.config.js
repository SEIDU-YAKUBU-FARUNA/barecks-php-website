/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'barecks-green': '#047857', // Deep emerald green
        'barecks-gold': '#fbbf24',  // Warm gold accent
      }
    },
  },
  plugins: [],
}