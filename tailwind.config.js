/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'soft-pink': '#FFB7C5',
        'pale-pink': '#FFD1DC',
        'kawaii-yellow': '#FFF9C4',
        'kawaii-blue': '#B3E5FC',
        'kawaii-purple': '#E1BEE7',
        'brand-primary': '#5D4037',
      },
      fontFamily: {
        'rounded': ['"Quicksand"', 'sans-serif'],
        'handwritten': ['"Pacifico"', 'cursive'],
        'pixel': ['"Press Start 2P"', 'cursive'],
        'silkscreen': ['"Silkscreen"', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1.5rem',
        '2xl': '2rem',
      }
    },
  },
  plugins: [],
}
