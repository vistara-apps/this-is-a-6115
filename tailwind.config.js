/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210 40% 40%)',
        accent: 'hsl(160 60% 50%)',
        bg: 'hsl(210 30% 10%)',
        surface: 'hsl(210 30% 15%)',
        text: 'hsl(0 0% 90%)',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0 0% 0% / 0.2)',
      },
    },
  },
  plugins: [],
}