// Lints the tests and src, with the writing-tests rules.
import parser from '@typescript-eslint/parser';
import vitest from '@vitest/eslint-plugin';
import aiFeedback from 'eslint-plugin-ai-feedback';
import sonarjs from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';
import vue from 'eslint-plugin-vue';
import vueParser from 'vue-eslint-parser';

export default [
  { files: ['**/*.ts'], languageOptions: { parser } },
  // The Vue rules, QUIZ-931. They come before the parser block, which adds the TypeScript parser.
  ...vue.configs['flat/recommended'].map(config => ({ ...config, files: ['**/*.vue'] })),
  {
    files: ['**/*.vue'],
    languageOptions: { parser: vueParser, parserOptions: { parser, extraFileExtensions: ['.vue'] } },
  },
  sonarjs.configs.recommended,
  unicorn.configs.recommended,
  aiFeedback.configs['writing-tests'],
  aiFeedback.configs.readability,
  // A focused, skipped, commented-out or malformed test, QUIZ-928. The
  // writing-tests config has no full equal for these rules. It has one for
  // vitest/expect-expect, which is require-assertion, so that rule is left out.
  {
    files: ['test/**/*.ts'],
    plugins: { vitest },
    rules: {
      'vitest/no-focused-tests': 'error',
      'vitest/no-disabled-tests': 'error',
      'vitest/no-commented-out-tests': 'error',
      // Vitest takes a failure message as the second argument of expect.
      'vitest/valid-expect': ['error', { maxArgs: 2 }],
    },
  },
  // Vue components are named in PascalCase, as the Vue style guide asks. The
  // .ts files still check that every directory is in kebab case.
  {
    files: ['**/*.vue'],
    rules: {
      'unicorn/filename-case': ['error', { case: 'pascalCase', checkDirectories: false }],
      // ponytail: warn, not error. The 8 reports are Navbar.vue and seven Statistics.vue. A rename
      // of Statistics.vue must also change the adding-a-quiz validator. Raise it to error with that rename.
      'vue/multi-word-component-names': 'warn',
    },
  },
];
