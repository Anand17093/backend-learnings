import js from '@eslint/js';
import globals from 'globals';

export default [
  {
    ignores: ['node_modules/**'],
  },

  js.configs.recommended, // ENables ESLint's recommended rules

  {
    files: ['**/*.js'],

    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.node,
    },

    rules: {
      'no-unused-vars': 'warn',
      'no-console': 'off',
    },
  },
];
