# Build Instructions: Reviewing AI-Generated Code Lessons

## Dependencies

Run `npm install` at the root, and in `domain/`, `server/` and `frontend/` if a package has no `node_modules`. This intent adds no dependency.

## Environment

No environment variable is necessary for the build or the tests. The server tests run with no `DATABASE_URL`, so lesson progress stays in memory.

## Build

1. Build the domain package. The build compiles `domain/src` to `server/src/domain/dist` and runs `scripts/check-lessons.mjs` last:

   ```
   npm --prefix domain run build
   ```

2. Lint the domain package:

   ```
   npm run lint:domain
   ```

## Build Verification

- The build exits 0 and prints `ai_code_review: 0 claims have no lesson`.
- The lint prints no error. Warnings are left as they are.
- `git status server/src/domain/dist` shows no change after a rebuild of committed source.

## Troubleshooting

- `<id>: game lesson has ...`, a word count or a paragraph message: the lesson breaks a `writing-a-lesson` rule. Fix the lesson in `domain/src/lessons/ai_code_review.ts`, never the dist output.
- An esbuild transform error in `domain/tests/lessons.test.ts`: a merge left a bracket out of the group row. Compare the row with `groups.ts`.
- `document is not defined` in the frontend tests: run them through `npm --prefix frontend test`, which sets the jsdom environment.
