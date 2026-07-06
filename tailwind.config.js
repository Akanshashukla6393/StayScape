/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'serif'],
      },
      colors: {
        gold: {
          50:  '#fdf9ec',
          100: '#faf0cc',
          200: '#f4de95',
          300: '#edc95a',
          400: '#e6b830',
          500: '#C9A84C',
          600: '#b08c30',
          700: '#8c6e24',
          800: '#6e551c',
          900: '#564214',
        },
      },
    },
  },
  plugins: [],
};
