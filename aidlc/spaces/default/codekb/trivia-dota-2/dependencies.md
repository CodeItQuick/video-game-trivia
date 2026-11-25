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

Text fallback: the ledgers and a skill script feed the citation generator. The domain compiles into the server folder, where the checks and the server read it. The frontend builds into `server/public`.

## Build Order

1. `domain`: `npm run build` (citations check, `tsc`, lesson check). A stale citations file stops the build. Run `npm run generate:citations` at the root after a ledger or bank change.
2. `frontend`: `npm run build`, run by the server `start` and `dev` scripts.
3. `server`: starts with the built domain and frontend.

## Internal Dependencies of the Lesson System

| Module | Imports |
|---|---|
| `lessons/index.ts` | the batch arrays or lesson consts of each area lesson file |
| `lessons/groups.ts` | `agentic-coding-categories`, `context-retrieval-categories`, `llm-evaluation-categories`, `llm-fundamentals-categories`, `prompting-categories`, `vibe-coding-categories`, `agent-specs-categories`, `llm-apis-categories` |
| `lessons/boss-fight.ts` | 32 tier files (eight areas, four tiers), `tiered-questioner` types, `lesson-view` types |
| `lessons/lesson-check.ts` | `lesson-view`, `groups`, `lesson-text` |
| `lessons/lesson-view.ts` | `generated/practice-citations` types, `role-track` types, `lesson-text`, `groups` |
| `server/src/app.js` | `domain/dist/lessons/index`, `lesson-view`, `boss-fight`, `generated/practice-citations`, `role-track`, `folklore` |
| `frontend LessonPage.vue` | `lesson-steps`, `lesson-link`, `track-link`, `player-identity`, `auth-session`, the game and graphic views |

A new lesson area, such as `ai_workflow`, needs these edits and no others. The `llm_apis` wiring is the latest example (`index.ts:30` and `:72-85`, `groups.ts:8`, `:23`, `:53`, `:55` and `:349-402`, `boss-fight.ts:32-35` and `:58`):

1. A new file `domain/src/lessons/<area>.ts` with one `quizNNNLessons` array per batch.
2. `index.ts`: one import block of the batch arrays, and their spreads at the end of `allLessons`.
3. `groups.ts`: one import of the category tuple and its type, a doc comment line that names the plan note, a typed group helper, a destructure of the tuple, and one `<area>: [...]` entry.
4. `boss-fight.ts`: four tier imports and one `lessonBanks` entry.
5. The test literals in `code-quality-assessment.md`, "Lesson Tests That a New Area Must Update".

## Circular References

- `domain/src/questioners/questioner-factory.ts` and `domain/src/role-track.ts` import each other. Both uses sit inside function bodies (QUIZ-132).

## Cross-Ledger Dependencies (ADR 0003)

- `context_retrieval-17` and `-18` (effective window, needle test) key one question each. `llm_fundamentals-04` and `-05` grade the same subject and are retired in favor of this ledger.
- Retrieval as a fix for made-up answers is graded in `context_retrieval`. Hallucination as a model property is graded in `llm_fundamentals`.
- Multi-turn degradation stays in `prompting`, agent memory and rule files in `agentic_coding`, knowledge-base poisoning in `ai_security`, and tool retrieval in `llm_apis`.
- `vibe_coding` owns the outcome of not reading generated code. The vulnerability rate stays in `security`, review findings in `ai_code_review`, productivity and skill atrophy in `ai_workflow`, per-line quality in `code_quality` and `prompting`, and agent loops and benchmark validity in `agentic_coding` (ledger header). `vibe_coding-48` and `-91` are retired as duplicates of `agentic_coding` and `llm_fundamentals` rows.
- `llm_apis` owns the single tool call, structured output, caching, cost and model choice, latency and streaming, and failures of a running integration (ledger header, `llm-apis-categories.ts`). It leaves temperature and model drift to `llm_fundamentals`, prompt wording to `prompting`, retrieval as a technique to `context_retrieval`, the agent loop to `agentic_coding`, attacks to `ai_security` and eval design to `llm_evaluation`.
- `agentic_coding-26`, `-28`, `-30` and the folklore row `-31` duplicate `llm_apis-01`, `-02`, `-08` and `-13` (`agentic_coding.md:307-309`). `agentic_coding-145` grades the prompt-cache share of an agent bill, next to `llm_apis` Caching & Reuse. `llm_fundamentals` cedes cost and latency to `llm_apis` (`llm-fundamentals-categories.ts:56`).
- `ai_workflow` owns measured productivity, learning, self-estimates and where developer time goes (ledger header). `code_quality` keeps the quality of AI-written code (`code_quality-29`, `-84`, `-104`), `security` keeps the security of generated code (`security-48`, `-68`, `-75`, `-135`), and `ai_code_review` keeps review of AI output, suggestion acceptance, pull request outcomes and trust as a review decision. `prompting-20` to `-23`, `-25`, `-28`, `-31` and `ai_code_review-24` are retired as duplicates of `ai_workflow` rows, and `ai_workflow-22` and `-31` are retired as duplicates of `ai_code_review` rows. `ai-workflow-categories.ts` also leaves agent loops to `agentic_coding`.
- `claimsWithoutLesson` treats a claim as taught when any lesson of any area names it, so a lesson in another area can hide a claim from the list. No lesson names a `vibe_coding` or an `ai_workflow` claim. One lesson of another area names an `llm_apis` claim: `tool-selection` (`agentic_coding.ts:20-25`) names `llm_apis-01`.

## Environment Dependencies

- `DATABASE_URL`: Postgres. Without it each store uses memory and logs a warning.
- Auth0 tenant settings in `frontend/.env.local` (template `frontend/.env.example`).
- `NODE_ENV=dev` turns on CORS for `http://localhost:5173`.
- Migration 010 (`lesson_progress`) is applied only to the database in `server/.env` (`NOW.md`).
