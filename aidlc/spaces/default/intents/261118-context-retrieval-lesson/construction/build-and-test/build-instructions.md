# Build Instructions

## Dependencies

Run these commands once on a new checkout. Run each command from the repository root.

```
npm ci
npm --prefix domain ci
npm --prefix server ci
npm --prefix frontend ci
```

Playwright runs the e2e suite in Chromium only. If Chromium is missing, run `npx playwright install chromium`.

## Environment

- The unit and integration suites need no environment variables and no database.
- The e2e suite starts the API on port 3000. Stop any other server on that port before you run it. If a server already runs there, Playwright fails with "http://localhost:3000/api/ is already used".
- Do not start the API with `server/.env` for a local check. That file names a hosted database, and a lesson page visit writes lesson progress to it.

## Build

1. Build the domain package. The build compiles `domain/src` to `server/src/domain/dist` and runs `scripts/check-lessons.mjs`:

   ```
   npm --prefix domain run build
   ```

2. Build the frontend only when `frontend/src` changes. This intent changes no frontend source:

   ```
   npm --prefix frontend run build
   ```

## Build Verification

- The domain build prints `context_retrieval: 0 claims have no lesson`.
- The domain build prints `generated file is up to date` for the citations file.
- `git diff --ignore-cr-at-eol --stat -- server/src/domain/dist` shows only the files that the change touched. On Windows, the build marks about 200 dist files as changed because of CRLF line ends. Stage only the files with a real change.

## Troubleshooting

- **The build says `practice-citations.ts` or `folklore-claims.ts` is stale.** Run `node scripts/generate-citations.mjs` from the root. If git then shows no content change, commit neither file.
- **A lesson fails on its word count, a statement or a badge.** The build names the lesson and the limit. A check statement holds at most 20 words, and a badge holds at most 8 words.
- **The lint reports a module type warning for `domain/eslint.config.js`.** This is a warning, not an error. The team does not fix lint warnings.
