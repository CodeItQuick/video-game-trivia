# Build Instructions: AI-Assisted Workflow Lessons

## Dependencies

Run `npm install` in the root, `domain/`, `server/` and `frontend/` once. This work adds no dependency.

## Environment

No new environment variable and no new service. The end-to-end tests use the existing Playwright setup (Chromium only).

## Build

1. Build the domain. The build compiles `domain/src` to `server/src/domain/dist/` and runs `scripts/check-lessons.mjs`:

   ```
   npm --prefix domain run build
   ```

2. Commit the rebuilt `server/src/domain/dist/` with the lesson change.

## Build verification

- The build exits 0.
- `node .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs ai_workflow` prints 0 claims.
- `npm run lint:domain` reports no error.

## Troubleshooting

- If the lesson check fails on a word count, a paragraph or an apply step, fix the lesson text in `domain/src/lessons/ai_workflow.ts`. Do not edit `dist`.
- If a first build in a new worktree reports stale citation files, run the build again (see the `writing-a-lesson` gaps).
