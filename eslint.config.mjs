import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    // The card and the dev pages' scripts: plain browser scripts, no modules.
    files: ['custom-hue-card.js', 'dev/**/*.js'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'script', globals: { ...globals.browser } }
  },
  {
    // The test cases run as a browser script and as a CommonJS module in Node.
    files: ['test/cases.js'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'script', globals: { ...globals.browser, module: 'readonly' } }
  },
  {
    files: ['**/*.mjs'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'module', globals: { ...globals.node } }
  },
  {
    rules: {
      'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none' }]
    }
  }
];
