/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./projects/*.html", "./assets/js/*.js"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0A2342',
          dark: '#051221',
        },
        gold: {
          DEFAULT: '#C8A34D',
          light: '#d4b771',
          dark: '#a6873b',
        },
        accent: {
          orange: '#F59E0B',
        },
        gray: {
          light: '#F5F5F5',
          dark: '#2C2C2C',
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
