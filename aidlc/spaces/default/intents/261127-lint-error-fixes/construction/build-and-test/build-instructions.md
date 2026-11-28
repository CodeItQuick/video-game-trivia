# Build Instructions: E60 Lint Error Fixes

## Dependencies

Run `npm install` in the root, `domain/`, `server/` and `frontend/` when `node_modules` is missing. This work adds no dependency.

## Environment

No environment variable or local service is necessary for the build, the lint or the unit tests. The e2e suite starts its own servers from `playwright.config`.

## Build commands

1. `npm run build` in `domain/`. It runs the citation check, `tsc` to `server/src/domain/dist`, and the lesson checks.
2. `npm run build` in `frontend/`. It writes the bundle to `server/public/`.
3. `npm run check:citations` from the root.

## Build verification

- Each command exits 0.
- `git status` shows no change in `server/src/domain/dist` or `server/public` after the build. A change there means that the committed output is old.

## Troubleshooting

- If the citation check fails, run `npm run generate:citations` and commit `domain/src/generated/`.
- If `tsc` reports a missing module after a rename, look for an old import path. The files now use kebab-case names.
