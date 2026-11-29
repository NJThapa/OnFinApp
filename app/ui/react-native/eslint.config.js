// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
  {
    // Existing code breaks these three rules (8 problems). They warn instead of failing until that code is
    // changed under component tests: https://github.com/NJThapa/OnFinApp/issues/13. Then remove this block.
    files: ['**/*.{js,jsx,ts,tsx}'],
    rules: {
      'react/display-name': 'warn',
      'react-hooks/refs': 'warn',
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
]);
