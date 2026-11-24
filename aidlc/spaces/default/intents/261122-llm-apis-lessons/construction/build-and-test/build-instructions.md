# Build Instructions: Building on LLM APIs Lessons

## Dependencies

Run `npm install` at the root and in `domain/`, `server/` and `frontend/`. This work adds no dependency.

## Environment

No environment variable is needed for the build or the unit tests. To look at the pages, start the API as `node ./src/app.js` in `server/`, with no `--env-file` flag and no `DATABASE_URL`. Start the frontend with `npm --prefix frontend run dev` on port 5173.

## Build

```
npm --prefix domain run build
```

The build compiles `domain/src` to `server/src/domain/dist` and runs `scripts/check-lessons.mjs`. The check fails on a lesson over 900 words, a short paragraph, an unknown or folklore claim, a missing game or a bad `order`.

## Verify

- The build prints `llm_apis: 0 claims have no lesson`.
- `npm run lint:domain` prints no error.

## Troubleshooting

If the build says that `practice-citations.ts` or `folklore-claims.ts` is stale on Windows, run `node scripts/generate-citations.mjs` from the root. If git shows no content change, the cause is CRLF line ends. Commit neither file.
