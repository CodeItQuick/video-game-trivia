// Lints ../e2e, QUIZ-928. Run it with `npm run lint:e2e`, from the repository
// root as the base path. It lives here because the plugins are installed here.
// It holds the test-shape rules only: e2e/ was never under the SonarJS and
// Unicorn rules of eslint.config.mjs.
import parser from '@typescript-eslint/parser';
import aiFeedback from 'eslint-plugin-ai-feedback';
import playwright from 'eslint-plugin-playwright';

export default [
  { files: ['**/*.ts'], languageOptions: { parser } },
  aiFeedback.configs['writing-tests'],
  // The writing-tests config has no full equal for these rules. It has one for
  // playwright/expect-expect, which is require-assertion, so that rule is left out.
  {
    files: ['**/*.ts'],
    plugins: { playwright },
    rules: {
      'playwright/no-focused-test': 'error',
      // A skip with a condition and a reason is the Playwright idiom for a
      // journey that the catalog cannot start. A skip with no condition is not.
      'playwright/no-skipped-test': ['error', { allowConditional: true, disallowFixme: true }],
      'playwright/no-commented-out-tests': 'error',
      'playwright/valid-expect': 'error',
      'playwright/missing-playwright-await': 'error',
      'playwright/no-wait-for-timeout': 'error',
      // ponytail: warn, not error. The one report is the forced second click of
      // doubleClickFirstOption (QUIZ-053). Raise it to error with the fix of that helper.
      'playwright/no-force-option': 'warn',
    },
  },
];
