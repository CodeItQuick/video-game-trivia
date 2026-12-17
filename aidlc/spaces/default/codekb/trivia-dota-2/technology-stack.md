# Technology Stack

Versions are the ranges in each `package.json`. The scan did not read the lock files for resolved versions. The focused scans of 2026-11-22 (`agent-specs-lessons`, `llm-apis-lessons`), 2026-11-24 (`ai-workflow-lessons`) and 2026-11-25 (`ai-review-lessons`) did not reread the manifests, so most versions below are from the 2026-11-21 run. The 2026-11-27 scan (`lint-error-fixes`) read the lint entries of the four manifests and the installed lint packages.

## Languages

| Language | Where | Notes |
|---|---|---|
| TypeScript ~5.9.3 | `domain/`, `frontend/` | Root pins 5.8.3. Domain uses `strict`, `module: nodenext`, target ES2022 |
| JavaScript (CommonJS) | `server/` | Requires the compiled domain from `server/src/domain/dist` |
| JavaScript (ESM) | `scripts/`, root `package.json` (`"type": "module"`) | Build and check scripts |
| SQL | `server/migrations/` | Postgres |
| Markdown | `docs/` (the backlog is in `docs/backlog/`), `NOW.md` | Ledgers are machine-read by `generate-citations.mjs` |

## Runtime and Hosting

- Node.js 20 or later (`README.md`). `server/src/auth.js` loads `jose` by dynamic import because Node before 22.12 cannot `require` an ESM module.
- Vercel: `@vercel/node` for `server/src/app.js`, `@vercel/static` for `server/public/**` (`server/vercel.json`).
- Postgres through Neon (`@neondatabase/serverless` ^1.1.0), named by `DATABASE_URL`.
- Auth0 for accounts.

## Server

| Library | Version | Use |
|---|---|---|
| fastify | ^5.6.2 | HTTP server |
| @fastify/static | ^9.0.0 | Serves `server/public` |
| @fastify/cors | ^11.2.0 | Dev only, origin `http://localhost:5173` |
| @neondatabase/serverless | ^1.1.0 | Postgres client |
| jose | ^6.2.10 | Token check |

## Frontend

| Library | Version | Use |
|---|---|---|
| vue | ^3.5.24 | UI |
| vite | ^7.2.4 | Dev server and build |
| @vitejs/plugin-vue | ^6.0.1 | SFC build |
| vue-tsc | ^3.1.4 | Type check in the build |
| tailwindcss, @tailwindcss/vite | ^4.1.18 | Styles |
| reka-ui | ^2.7.0 | Interactive primitives |
| chart.js, vue-chartjs | ^4.6.1, ^5.3.4 | Bars graphic and statistics |
| mermaid | ^12.3.0 | Flow graphic |
| @auth0/auth0-vue | ^2.9.0 | Sign-in |

## Test and Quality Tools

| Tool | Version | Where |
|---|---|---|
| vitest | 4.0.16 (domain, frontend), ^4.0.18 (server) | Unit and integration tests |
| @vitest/coverage-v8 | ^4.0.16, ^4.1.11 | Coverage scripts |
| @vue/test-utils, jsdom | ^2.4.6, ^28.1.0 | Frontend tests |
| @playwright/test | ^1.62.1 | `e2e/`, Chromium only |
| @stryker-mutator/core, vitest-runner | ^10.0.0 | Mutation tests in each package |
| ts-node | ^10.9.2 | `domain` `start` script |

## Lint Tools

State on 2026-11-27. The two plugins marked new are uncommitted on branch `more-lessons-available`.

| Tool | Range | Installed | Where |
|---|---|---|---|
| eslint | ^10.15.0 | 10.15.0 | `server`, `frontend`. `domain` has no direct entry and runs 10.15.0 from its `node_modules` |
| @eslint/js, @eslint/eslintrc | ^10.0.1, ^3.3.3 | | `domain` (recommended rules and `FlatCompat`) |
| @typescript-eslint/eslint-plugin, parser | ^8.56.0 | | `domain`. `frontend` has the parser at ^8.74.0 |
| eslint-plugin-ai-feedback | GitHub `CodeItQuick/eslint-plugin-ai-feedback` | 1.1.0 | All three packages, `writing-tests` config |
| eslint-plugin-sonarjs (new) | ^4.2.3 | 4.2.3 | All three packages, `recommended` config |
| eslint-plugin-unicorn (new) | ^80.0.0 | 80.0.0 | All three packages, `recommended` config, no overrides |

The lint configs and the error counts are in `code-quality-assessment.md`, "Lint Setup".
