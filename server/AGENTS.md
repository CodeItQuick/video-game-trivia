# Server — Agent Instructions

Fastify HTTP server. Serves the compiled domain logic and static frontend assets. Also supports AWS Lambda via `src/lambda.js`.

## Key Commands

```bash
npm run dev     # Start dev server (NODE_ENV=dev)
npm start       # Start production server
npm test        # Run Vitest tests
```

## Important: Domain Code

The server consumes compiled domain code from `src/dist/`. **Do not edit `src/dist/` directly.** To change domain logic:
1. Edit source files in `domain/src/`.
2. Run `npm run build` from the `domain/` directory.
3. The compiled output lands in `server/src/dist/` automatically.

## File Responsibilities

| File | Purpose |
|---|---|
| `src/app.js` | Fastify server setup, routes, static file serving |
| `src/lambda.js` | AWS Lambda adapter wrapping the Fastify app |
| `src/session-store.js` | In-memory session management for active games |
| `src/dist/` | Auto-generated — compiled output from `domain/` |

## Adding a New API Endpoint

1. Add the route handler in `src/app.js`.
2. Use `session-store.js` for any game session state.
3. Add tests in `tests/`.
4. Ensure the corresponding domain logic is built and available in `src/dist/`.