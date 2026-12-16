// Lints the tests and src, with the writing-tests rules.
import parser from '@typescript-eslint/parser';
import aiFeedback from 'eslint-plugin-ai-feedback';
import sonarjs from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';
import vueParser from 'vue-eslint-parser';

export default [
  { files: ['**/*.ts'], languageOptions: { parser } },
  {
    files: ['**/*.vue'],
    languageOptions: { parser: vueParser, parserOptions: { parser, extraFileExtensions: ['.vue'] } },
  },
  sonarjs.configs.recommended,
  unicorn.configs.recommended,
  aiFeedback.configs['writing-tests'],
  aiFeedback.configs.readability,
  // Vue components are named in PascalCase, as the Vue style guide asks. The
  // .ts files still check that every directory is in kebab case.
  {
    files: ['**/*.vue'],
    rules: { 'unicorn/filename-case': ['error', { case: 'pascalCase', checkDirectories: false }] },
  },
];
