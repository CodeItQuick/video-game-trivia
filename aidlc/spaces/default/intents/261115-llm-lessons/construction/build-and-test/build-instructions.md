# Build Instructions — How LLMs Work Lessons

## Dependencies

Run `npm install` in the repo root, `domain/`, `server/` and `frontend/` if the `node_modules` folders are missing. This work adds no dependency.

## Environment

- The domain build and the unit tests need no environment variables.
- The e2e suite (`npm run e2e`) starts the server with `server/.env`, so it uses the database in that file. A page check by hand needs no database: start the API without `--env-file`, and it keeps progress in memory (`writing-a-lesson`, entry QUIZ-753-4).

## Build

```bash
cd domain && npm run build
```

This command checks that the citations are current, compiles with `tsc` into `server/src/domain/dist`, and runs the lesson check (`scripts/check-lessons.mjs`). A lesson that breaks a rule fails the build.

```bash
cd frontend && npx vue-tsc -b
```

```bash
npm run lint:domain
```

## Verify the build

- The domain build exits 0 and prints `llm_fundamentals: 96 claims have no lesson` (106 keyable claims, minus the 10 that batch 1 teaches).
- Do not commit the line-ending-only changes in `server/src/domain/dist/`.

## Troubleshooting

- "practice-citations.ts or folklore-claims.ts is stale": run `node scripts/generate-citations.mjs`, then build again.
- The frontend lesson-steps snapshot fails after a new lesson: update it with `npx vitest run -u` in `frontend/`, and check that the diff only adds the new lessons.
