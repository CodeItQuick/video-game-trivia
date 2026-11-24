# Test Results: Building on LLM APIs Lessons

Run on 2026-11-22 at commit `aa5e7675`, on branch `more-lessons-available`.

## Build

- `npm --prefix domain run build`: exit 0. It printed `llm_apis: 0 claims have no lesson`.
- `npm run lint:domain`: exit 0, no error.

## Tests

| Command | Result |
|---|---|
| `npm test`, the domain suite | 902 passed |
| `npm test`, the server suite | 358 passed |
| `npm test`, the frontend suite (jsdom) | 1321 passed |
| `npm test`, the end-to-end suite (Chromium, Playwright) | 45 passed, 1 failed |
| `npx playwright test e2e/accessibility.spec.ts`, rerun | 9 passed |
| `npm --prefix domain test -- --run`, rerun | 902 passed |

Exit code of `npm test`: 1.

## Failure details

1. `e2e/accessibility.spec.ts:88`, "the result modals are real dialogs > the background is inert while it is open", failed in the full run. Artifact: `test-results/accessibility-the-result-m-788fd-d-is-inert-while-it-is-open-chromium/test-failed-1.png`. The spec passed 9 of 9 when run alone. This work changed lesson data only. Filed as QUIZ-827.
2. `domain/tests/lesson-check.test.ts`, "the shipped lessons > have no problems", timed out in the coverage run: 5217 ms against the 5000 ms default. This is QUIZ-810. The rerun with `--testTimeout=60000` passed.

## Coverage

`npm --prefix domain run coverage -- --testTimeout=60000`: exit 0, 902 passed. Lines 97.72 percent, statements 97.54 percent, branches 87.27 percent, functions 95.59 percent. The Step 1 baseline was 97.63 percent of lines.

The same command with the default timeout exited 1, only because of the QUIZ-810 timeout. No other step of the command was stopped by it.

## Browser check

All 40 lessons were opened in Chromium through Playwright, at 1280 px and at 375 px. No page scrolled sideways.
