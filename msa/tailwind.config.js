/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#14532d', // dark green
          light: '#22c55e',   // lighter green
          dark: '#052e16',    // almost black-green
        },
        black: '#000',
        background: '#0a0f0a', // deep black-green background
      },
      backgroundImage: {
        'green-gradient': 'linear-gradient(135deg, #14532d 0%, #000 100%)',
      },
    },
  },
  plugins: [],
};
