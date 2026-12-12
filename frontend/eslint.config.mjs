// Lints the tests and src, with the writing-tests rules.
import parser from '@typescript-eslint/parser';
import aiFeedback from 'eslint-plugin-ai-feedback';
import sonarjs from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';

export default [
  { files: ['**/*.ts'], languageOptions: { parser } },
  sonarjs.configs.recommended,
  unicorn.configs.recommended,
  aiFeedback.configs['writing-tests'],
  aiFeedback.configs.readability,
];
