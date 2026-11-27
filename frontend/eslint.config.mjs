// Lints the tests only, with the writing-tests rules.
import parser from '@typescript-eslint/parser';
import aiFeedback from 'eslint-plugin-ai-feedback';

export default [
  { files: ['**/*.ts'], languageOptions: { parser } },
  aiFeedback.configs['writing-tests'],
];
