# Developer Scan: How LLMs Work lessons (focused, Minimal)

Snapshot commit: 2a1f82d32c9d0595081d2a9940e13564f5a2db22. Repo: trivia-dota-2 (project root). Store verdict: NO_STORE.

## Developer Code Scan Results

### Scan Coverage
- **Analyzed deeply**:
  - domain/src/lessons/lesson.ts
  - domain/src/lessons/index.ts
  - domain/src/lessons/groups.ts
  - domain/src/lessons/boss-fight.ts
  - domain/src/lessons/lesson-text.ts
  - domain/src/lessons/lesson-check.ts
  - domain/src/lessons/lesson-view.ts
  - domain/src/llm_fundamentals_questions/llm-fundamentals-categories.ts
  - docs/research/practice/llm_fundamentals.md (header, scope notes, every claim row parsed for grade and key role)
  - frontend/src/lesson-link.ts
  - frontend/src/features/lessons/lesson-steps.ts
  - server/src/lesson-progress.js
  - .claude/skills/writing-a-lesson/ (SKILL.md and scripts/claims-without-lesson.mjs)
- **Skimmed only**:
  - domain/src/lessons/llm_evaluation.ts (first lesson read whole as the newest worked example, the rest by export list)
  - domain/src/lessons/agentic_coding.ts, domain/src/lessons/prompting.ts (by export name only)
  - domain/src/llm_fundamentals_questions/{junior,mid,senior,staff}.ts (question count, first questions, tag shape)
  - frontend/src/features/lessons/ (LessonPage.vue script head, lesson-types.ts head, component file list)
  - frontend/src/features/ (role-track/RoleTrack.vue lesson link, game-over/WeakestTopicLessons.vue, game-over/QuestionHistory.vue fetch)
  - frontend/src/pages/ (file list)
  - server/src/app.js (lines 600 to 680, the four lesson routes; outside the snapshot paths)
  - package.json, domain/package.json, frontend/package.json, server/package.json
  - domain/src/role-track.ts, frontend/src/quiz-registry/quiz-registry.ts, scripts/check-lessons.mjs (grep and head)
  - NOW.md, jira.md (grep only), docs/notes/ (file names only)
- **Left out**:
  - server/src/domain/dist/ (build output of domain/)
  - domain/src/generated/ (written by scripts/generate-citations.mjs)
  - node_modules/, test-results/, coverage/, reports/, .stryker-tmp/
  - .claude/ except .claude/skills/writing-a-lesson/, aidlc/ (AI-DLC install and workspace)

### Packages Found
- domain — library — TypeScript — quiz domain, banks, ledgers' generated citations, lessons; builds into server/src/domain/dist
- server — service — JavaScript (CommonJS) — Fastify API; serves lessons and stores lesson progress
- frontend — UI — Vue 3 + TypeScript — lesson list, lesson step pages, games
- root — workspace scripts — Node ESM — scripts/generate-citations.mjs, scripts/check-lessons.mjs, Playwright e2e

### Build System
- **Type**: npm per package, no workspaces tool
- **Config Files**: package.json, domain/package.json, frontend/package.json, server/package.json
- **Build Dependencies**: domain `npm run build` = `generate-citations.mjs --check` -> `tsc` (to server/src/domain/dist) -> `check-lessons.mjs`; server requires `./domain/dist/lessons/*`; frontend copies the lesson types and does not import domain

### APIs Discovered
- REST (Fastify) — server/src/app.js — 4 lesson routes: `GET /api/lessons?area=`, `GET /api/lessons/:id`, `POST /api/lessons/:id/progress`, `GET /api/lesson-index`
- Client URL scheme — frontend/src/lesson-link.ts — `?lesson=<id>&step=<n>`, `?lessons=<area>`, `?folklore=<area>`

### Frameworks & Libraries
- TypeScript — 5.9 (domain, frontend), 5.8.3 (root) — language
- Vue — ^3.5.24 — lesson UI
- Fastify — ^5.6.2 — API
- @neondatabase/serverless — ^1.1.0 — lesson_progress table
- mermaid ^12.3.0, chart.js ^4.6.1 — flow and bars graphics
- Vitest 4.0.16 — tests; Playwright ^1.62.1 — e2e and lesson screenshots

### Test Coverage
- **Test Directories**: domain/tests (lessons.test.ts, lesson-check.test.ts, lesson-view.test.ts, boss-fight.test.ts), server/tests (lessons.test.js, role-track.test.js), frontend tests (not opened)
- **Test Frameworks**: Vitest, Playwright
- **Coverage Config**: present (`coverage` scripts with @vitest/coverage-v8; Stryker mutation)

### Code Quality Indicators
- **Linting**: ESLint in domain/ (`npm run lint`)
- **CI/CD**: none (QUIZ-044 skipped by decision, NOW.md)
- **Documentation**: dense doc comments that cite QUIZ ticket ids; the writing-a-lesson skill and docs/notes/2026-11-07-lesson-format.md hold the authoring rules

### Technical Debt Signals
- The build check accepts a `contested` claim in `claimIds` (lesson-check.ts rejects only `retired`, `unsupported`, and folklore outside the myth). llm_fundamentals has 2 contested rows.
- The frontend lesson types are a hand copy of domain/src/lessons/lesson.ts (lesson-types.ts header), so a schema change needs two edits.
- The project CLAUDE.md names the build output `server/src/dist`. The real path is `server/src/domain/dist` (app.js, check-lessons.mjs, the skill script).
- No script catches lesson text that states more than its ledger row (SKILL.md step 5 is a manual read).

## Handoff Summary
- **Intent-relevant finding**: llm_fundamentals has 0 lessons. The ledger (L4, 7 passes) holds 106 teachable claims (15 strong, 91 moderate, each keys a question), 18 folklore rows for myths, 2 contested and 5 retired. The bank holds 400 questions in 6 categories. A first batch must add `domain/src/lessons/llm_fundamentals.ts`, its entries in `domain/src/lessons/index.ts`, the four tiers in `lessonBanks` (domain/src/lessons/boss-fight.ts:30), an `llm_fundamentals` entry in `lessonGroups` (domain/src/lessons/groups.ts:26) keyed by `LLM_FUNDAMENTALS_CATEGORIES`, and the count literals in domain/tests/lessons.test.ts, server/tests/lessons.test.js and server/tests/role-track.test.js. `areaOf('llm-fundamentals')` already gives `llm_fundamentals` (lesson-view.ts:36, role-track.ts:70).
- **Risks / follow-up**: No llm_fundamentals lesson plan in docs/notes/ and no jira.md ticket for these lessons were found, so the plan and tickets are new work (the E52 pattern: a plan note, then batches of 3). Do not teach the 2 contested claims as fact; the build does not stop it. Group titles must equal bank category strings, or WeakestTopicLessons.vue draws no pointer. Long-context claims -01 to -05 are retired and belong to context_retrieval.
