// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

// The names Jest gives every test file without an import.
const jestGlobals = Object.fromEntries(
  [
    'describe',
    'it',
    'test',
    'expect',
    'jest',
    'beforeEach',
    'afterEach',
    'beforeAll',
    'afterAll',
  ].map((name) => [name, 'readonly']),
);

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
  // A name reused inside a block hides the outer one, e.g. a caught error hiding the error shown.
  {
    rules: { 'no-shadow': 'error' },
  },
  {
    files: ['**/*.test.js', '**/*.test.jsx', '__tests__/**'],
    languageOptions: { globals: jestGlobals },
  },
]);
