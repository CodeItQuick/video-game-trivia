# Dependencies

External package versions are in `technology-stack.md`. This file records how the parts depend on each other.

## Package Dependencies

```mermaid
flowchart LR
  Ledgers[docs/research/practice] --> GenScript[scripts/generate-citations.mjs]
  SkillLedger[.claude/skills/evidence-based-practice-questions validate-ledger.mjs] --> GenScript
  GenScript --> Domain[domain/src]
  Domain -->|tsc| Dist[server/src/domain/dist]
  Dist --> CheckLessons[scripts/check-lessons.mjs]
  Dist --> ClaimsScript[claims-without-lesson.mjs]
  Dist --> Server[server/src/app.js]
  Frontend[frontend/src] -->|vite build| Public[server/public]
  Public --> Server
```

<!-- Text fallback: the ledgers and a skill script feed the citation generator, which writes into domain/src. The domain compiles to server/src/domain/dist. The lesson check, the claims script and the server read that output. The frontend builds into server/public, which the server serves. -->

Text fallback: the ledgers and a skill script feed the citation generator. The domain compiles into the server folder, where the checks and the server read it. The frontend builds into `server/public`.

## Build Order

1. `domain`: `npm run build` (citations check, `tsc`, lesson check). A stale citations file stops the build. Run `npm run generate:citations` at the root after a ledger or bank change.
2. `frontend`: `npm run build`, run by the server `start` and `dev` scripts.
3. `server`: starts with the built domain and frontend.

## Internal Dependencies of the Lesson System

| Module | Imports |
|---|---|
| `lessons/index.ts` | each area lesson file |
| `lessons/groups.ts` | `agentic-coding-categories`, `llm-evaluation-categories`, `llm-fundamentals-categories`, `prompting-categories` |
| `lessons/boss-fight.ts` | 16 tier files (four areas, four tiers), `tiered-questioner` types, `lesson-view` types |
| `lessons/lesson-check.ts` | `lesson-view`, `groups`, `lesson-text` |
| `lessons/lesson-view.ts` | `generated/practice-citations` types, `role-track` types, `lesson-text`, `groups` |
| `server/src/app.js` | `domain/dist/lessons/index`, `lesson-view`, `boss-fight`, `generated/practice-citations`, `role-track`, `folklore` |
| `frontend LessonPage.vue` | `lesson-steps`, `lesson-link`, `track-link`, `player-identity`, `auth-session`, the game and graphic views |

A new lesson area adds one import to `index.ts`, one category import to `groups.ts`, and four tier imports to `boss-fight.ts`.

## Circular References

- `domain/src/questioners/questioner-factory.ts` and `domain/src/role-track.ts` import each other. Both uses sit inside function bodies (QUIZ-132).

## Cross-Ledger Dependencies (ADR 0003)

- `context_retrieval-17` and `-18` (effective window, needle test) key one question each. `llm_fundamentals-04` and `-05` grade the same subject and are retired in favor of this ledger.
- Retrieval as a fix for made-up answers is graded in `context_retrieval`. Hallucination as a model property is graded in `llm_fundamentals`.
- Multi-turn degradation stays in `prompting`, agent memory and rule files in `agentic_coding`, knowledge-base poisoning in `ai_security`, and tool retrieval in `llm_apis`.
- `claimsWithoutLesson` treats a claim as taught when any lesson of any area names it, so a lesson in another area can hide a Context & Retrieval claim from the list.

## Environment Dependencies

- `DATABASE_URL`: Postgres. Without it each store uses memory and logs a warning.
- Auth0 tenant settings in `frontend/.env.local` (template `frontend/.env.example`).
- `NODE_ENV=dev` turns on CORS for `http://localhost:5173`.
- Migration 010 (`lesson_progress`) is applied only to the database in `server/.env` (`NOW.md`).
