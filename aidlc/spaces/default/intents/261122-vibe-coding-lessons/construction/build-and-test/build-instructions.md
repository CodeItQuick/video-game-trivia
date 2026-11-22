# Build Instructions: Vibe Coding Lessons

## Dependencies

Run `npm install` in the root, in `domain/`, in `server/` and in `frontend/`.
Playwright needs Chromium: `npx playwright install chromium`.

## Environment

No new environment variable or service. The lesson routes run on the
in-memory server (`server/src/app.js`) with no database. Lesson progress needs
migration 010 only on a database (team practice, Deployment).

## Build

1. In `domain/`, run `npm run build`. It runs
   `scripts/generate-citations.mjs --check`, then `tsc` (output to
   `server/src/domain/dist/`), then `scripts/check-lessons.mjs`.
2. The frontend build in `server/public/` does not change in this work. Lesson
   data reaches the page through the server.

## Verification

- `npm run build` in `domain/` exits 0.
- `git diff --ignore-cr-at-eol --numstat -- server/src/domain/dist` lists only
  the files that the change touched. Commit only those files.

## Troubleshooting

- "practice-citations.ts or folklore-claims.ts is stale": the generated file
  has CRLF line endings after a Windows checkout (QUIZ-548). Run
  `node scripts/generate-citations.mjs` from the root, then run the build
  again. Check that `git diff --ignore-cr-at-eol` shows no content change in
  `domain/src/generated/`. The error text names `npm run generate:citations`,
  which exists only in the root `package.json`.
- Dist files with line-ending changes only: leave them uncommitted.
