/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./**/*.liquid",
    "./src/**/*.{js,css}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#D97706', // Ámbar (ejemplo)
        secondary: '#4B5563', // Gris oscuro
        crema: '#FFF6E5',
        chocolate: '#4E342E',
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        logo: ['"Playfair Display"', 'serif'],
      },
    },
  },
  plugins: [],
}
