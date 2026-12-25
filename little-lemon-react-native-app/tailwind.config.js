const colors = require('./constants/colors');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors,
      fontFamily: {
        'markazi-medium': ['MarkaziText-Medium', 'serif'],
        'karla-regular': ['Karla-Regular', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
