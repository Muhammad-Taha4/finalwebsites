/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0a1628',
          light: '#1e3a8a',
          dark: '#030712',
        },
        accent: {
          DEFAULT: '#1e40af',
          hover: '#1d4ed8',
          gold: '#f59e0b',
        },
        success: '#10b981',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
