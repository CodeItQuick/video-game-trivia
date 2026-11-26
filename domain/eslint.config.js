// Basic ESLint config for TypeScript and Vitest/Jest testing
import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';
import parser from '@typescript-eslint/parser';
import aiFeedback from 'eslint-plugin-ai-feedback';

const compat = new FlatCompat();

export default [
  js.configs.recommended,
  ...compat.extends('plugin:@typescript-eslint/recommended'),
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser,
      parserOptions: { ecmaVersion: 2020, sourceType: 'module' },
    },
    rules: {
      'no-console': 'off', // Allow console.log in tests
      '@typescript-eslint/no-unused-expressions': 'warn',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
    },
  },
  {
    files: ['**/*.test.ts'],
    rules: {
      'no-undef': 'off',
    },
  },
  aiFeedback.configs['writing-tests'],
];
