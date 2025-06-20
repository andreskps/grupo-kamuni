/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './layout/*.liquid',
    './templates/**/*.liquid',
    './sections/**/*.liquid',
    './snippets/**/*.liquid',
    './assets/*.js',
    './assets/*.css', // Incluye archivos CSS personalizados
  ],
  theme: {
    extend: {
      colors: {
        'kamuni-brown': '#61442C',
        'kamuni-turquoise': '#00928B',
        'kamuni-coral': '#E53B58',
        'kamuni-gold': '#F2A414',
        'kamuni-aqua': '#9CD9CA',
        'white': '#FFFFFF',
        ' black': '#000000',
      },
      fontFamily: {
        'cabo-rounded': ['"Cabo Rounded"', 'sans-serif'],
        'helvetica': ['Helvetica', 'sans-serif'],
        'mermaid': ['Mermaid', 'serif'],
        'rounded-elegance': ['"Rounded Elegance"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
