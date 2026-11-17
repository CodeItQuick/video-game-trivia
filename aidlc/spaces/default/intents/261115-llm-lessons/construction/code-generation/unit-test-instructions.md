# Unit Test Instructions — How LLMs Work Lessons

## Framework

Vitest in `domain/` and in `server/`. The runners exist. No new configuration is needed.

## Commands (scoped to this work)

Run each from the repo root, as its own command.

```bash
cd domain && npx vitest run tests/lessons.test.ts
```

```bash
cd server && npx vitest run tests/lessons.test.js tests/role-track.test.js
```

The server tests read the built domain output in `server/src/domain/dist`. Run `npm run build` in `domain/` before the server command.

## Tests to write (Minimal strategy: one per requirement)

In `domain/tests/lessons.test.ts`, in a new `describe('llm_fundamentals lessons')` block:

| Test | Requirement |
|---|---|
| The area has the three batch-1 lessons, each with `area: 'llm_fundamentals'` | FR3.1 |
| Each `llm_fundamentals` group title is a `LLM_FUNDAMENTALS_CATEGORIES` string | FR3.2 |
| `bossQuestions` gives at least one question for each new lesson | FR3.3 |
| `areaOf('llm-fundamentals')` gives `'llm_fundamentals'` | FR3.5 |
| No new lesson uses `llm_fundamentals-37`, `-64` or a retired row as a claim or a myth | FR1.3 |
| A question keyed by a lesson claim maps to that lesson | FR4.5 |

The expected side of each assert is a literal (project rule: literal expected values). Use the real built data. Mock nothing.

Also update the existing count literals in `domain/tests/lessons.test.ts`, `server/tests/lessons.test.js` and `server/tests/role-track.test.js` to the new lesson total.

## Coverage

This scope sets no coverage floor. The existing suites stay green.

## Test data

The lessons, the ledger citations and the bank are the test data. Nothing is seeded.
