// Basic ESLint config for TypeScript and Vitest/Jest testing
import process from 'node:process';
import js from '@eslint/js';
import tseslint from '@typescript-eslint/eslint-plugin';
import parser from '@typescript-eslint/parser';
import aiFeedback from 'eslint-plugin-ai-feedback';
import sonarjs from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';

// eslint-plugin-ai-feedback parses the neighbours of a file with the parser
// options of that file. In single-run mode, typescript-eslint gives the second
// parse of a file a program with no types. With typed lint, each test file that
// was a neighbour first then gets false no-unsafe-* reports. Remove this line
// when the plugin parses a neighbour without projectService. QUIZ-924.
process.env.TSESTREE_SINGLE_RUN = 'false';

export default [
  // Generated reports, gitignored. QUIZ-882.
  { ignores: ['coverage/', 'reports/'] },
  { linterOptions: { reportUnusedDisableDirectives: 'error' } },
  js.configs.recommended,
  ...tseslint.configs['flat/recommended-type-checked'],
  sonarjs.configs.recommended,
  unicorn.configs.recommended,
  {
    files: ['**/*.ts', '**/*.d.mts'],
    languageOptions: {
      parser,
      parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'module',
        // Typed lint. Each file takes the nearest tsconfig.json. QUIZ-924.
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      'no-console': 'off', // Allow console.log in tests
      '@typescript-eslint/no-unused-expressions': 'warn',
      // More than 30 reports each, so these two stay at warn until their fix stories. QUIZ-924.
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@typescript-eslint/no-unnecessary-type-assertion': 'warn',
      '@typescript-eslint/explicit-function-return-type': 'off',
    },
  },
  {
    // No tsconfig holds the JavaScript files, so they get no typed rule. QUIZ-924.
    files: ['**/*.js', '**/*.mjs'],
    ...tseslint.configs['flat/disable-type-checked'],
  },
  {
    // The build scripts run in Node. QUIZ-881.
    files: ['scripts/**/*.mjs'],
    languageOptions: { globals: { console: 'readonly', process: 'readonly' } },
  },
  {
    files: ['**/*.test.ts'],
    rules: {
      'no-undef': 'off',
    },
  },
  aiFeedback.configs['writing-tests'],
  aiFeedback.configs.readability,
  {
    rules: {
      // Domain terms, not abbreviations: DevOps, the MBTI letter pairs, and the
      // full word "application" that the rule wants to shorten to "app".
      'unicorn/name-replacements': ['error', {
        allowList: {
          DevOpsQuestioner: true,
          DevOpsCategory: true,
          eVsI: true,
          jVsP: true,
          applicationDeveloperQuestions: true,
          'application-developer': true,
        },
      }],
    },
  },
];
