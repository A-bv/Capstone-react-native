// Every colour of the app. Kept in JavaScript as a CommonJS module so that
// tailwind.config.js, which cannot use "import", reads the same list.
module.exports = {
  primary: {
    green: '#495E57',
    yellow: '#F4CE14',
  },
  secondary: {
    pink: '#EE9972',
    pale: '#FBDABB',
  },
  highlight: {
    lightGray: '#EDEFEE',
    darkGray: '#333333',
  },
  black: {
    DEFAULT: '#000000',
    100: '#1E1E2D',
    200: '#232533',
  },
  gray: {
    100: '#D2D2E3',
    200: '#88889A',
  },
  // Error text, chosen to stay readable on each background.
  error: {
    onGreen: '#FFD0C7',
    onLight: '#B91C1C',
  },
};
