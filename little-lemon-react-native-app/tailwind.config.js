const colors = require('./constants/colors');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors,
      fontSize: {
        'subtitle': '2.5rem', // 40px
        'medium': '1.125rem', // 18px
        'card-title': '1.125rem', // 18px
        'paragraph': '1rem', // 16px
        'highlight': '1rem', // 16px
      },
      lineHeight: {
        'default': '1.5',
      },
      borderRadius: {
        'default': '1rem',
      },
      fontFamily: {
        'markazi-medium': ['MarkaziText-Medium', 'serif'],
        'karla-regular': ['Karla-Regular', 'sans-serif'],
      },
    },
  },
  plugins: [],
}