# Build Instructions: Agent Specs & Planning Lessons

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
3. The root `package.json` has no `build` script. The TypeScript build is the
   domain build in step 1.

## Verification

- `npm run build` in `domain/` exits 0, and its last lines print
  `agent_specs: 0 claims have no lesson`.
- `git diff --ignore-cr-at-eol --numstat -- server/src/domain/dist` lists only
  the files that the change touched. Commit only those files.

## Troubleshooting

- Dist files with line-ending changes only: leave them uncommitted. Run
  `git checkout -- server/src/domain/dist domain/src/generated` to drop them.
- `lesson-check.test.ts` "have no problems" times out at 5000 ms when other
  test runs load the machine. Run the suite again alone (QUIZ-810).
