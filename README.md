# Developer Skills Quiz

A quiz and assessment app for the evaluation of developer skills. The app is not a game.

Candidates sign in, pick a quiz or a role track, and answer timed questions. The app records results and shows strengths, weaknesses, and a difficulty breakdown per topic.

## Structure

| Folder | Contents |
|---|---|
| `domain/` | TypeScript quiz logic and question banks. The build writes to `server/src/dist/`. |
| `server/` | Fastify API, Postgres migrations, and Vercel config. |
| `frontend/` | Vue and Vite client. The build writes to `server/public/`. |
| `e2e/` | Playwright tests. |
| `docs/` | Notes and research for the question banks. |

## Requirements

- Node.js 20 or later
- A Postgres database
- An Auth0 tenant

## Setup

1. Install the dependencies in the root, `domain/`, `server/`, and `frontend/` folders with `npm install`.
2. Create `server/.env` with these values:
   - `DATABASE_URL`
   - `AUTH0_DOMAIN`
   - `AUTH0_AUDIENCE`
   - `RESULTS_API_KEY`
3. Give the frontend `VITE_AUTH0_DOMAIN`, `VITE_AUTH0_CLIENT_ID`, and `VITE_AUTH0_AUDIENCE`.
4. Apply the migrations with `npm run migrate` in `server/`.
5. Build the domain with `npm run build` in `domain/`.

## Run

```bash
npm run start:server     # API on the server
npm run start:frontend   # Vite dev server
```

## Test

```bash
npm test                 # all four levels below
npm run test:domain      # quiz logic, question banks, and lessons (Vitest)
npm run test:server      # API (Vitest)
npm run test:frontend    # Vue client (Vitest)
npm run e2e              # whole app in a browser (Playwright)
npm run lint:domain
```

## Contribute

Do not edit `server/src/dist/`. Edit `domain/src/` and run the domain build.

Use Arlo's Commit Notation for commit messages. `CLAUDE.md` and `.gitmessage` contain the details.

The backlog is in `docs/backlog/`. The current goal is in `NOW.md`.
