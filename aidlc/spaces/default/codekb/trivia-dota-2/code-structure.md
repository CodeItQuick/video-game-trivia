# Code Structure

## Packages

| Folder | Language | Role |
|---|---|---|
| `domain/` | TypeScript (ESM source, compiled by `tsc` with `module: nodenext`) | Banks, questioners, game engine, lessons, generated citations |
| `server/` | JavaScript (CommonJS) | Fastify API, Postgres stores, migrations, Vercel entry |
| `frontend/` | TypeScript and Vue 3 SFCs | Client, built by Vite into `server/public` |
| `e2e/` | TypeScript | Playwright journeys, accessibility, contrast, motion |
| `scripts/` | Node ESM | `generate-citations.mjs`, `check-lessons.mjs`, `hooks/commit-msg` |
| `docs/` | Markdown | ADRs, ledgers (`research/practice/`), plan notes (`notes/`), specs |

## Domain Layout

- `src/<area>_questions/`: one bank per area. Four tier files (`junior.ts`, `mid.ts`, `senior.ts`, `staff.ts`) default-export a `RawQuestion[]`. A `<area>-categories.ts` exports the category tuple and its type. Each question carries two tags: its category first, then a free tag. The built tier files in `server/src/domain/dist` are CommonJS (`exports.default`). Older banks name their tier files by role in snake_case (for example `agile_questions/agile_coach.ts`, `dev_questions/junior_dev.ts`). 26 such folders exist.
- `src/questioners/`: one questioner per quiz. Most extend `TieredQuestioner`. `questioner-factory.ts` maps a type string to a constructor.
- `src/lessons/`: the lesson system.
  - `lesson.ts`: types (`Lesson`, `Graphic`, `Game`, `GapGuesser`, `Detective`, `ShipIt`, `Finding`, `TruthCheck`, `StepKey`)
  - `<area>.ts`: lesson data. `agentic_coding.ts` and `prompting.ts` export one const per lesson. `llm_evaluation.ts`, `llm_fundamentals.ts` and `context_retrieval.ts` also export one array per batch ticket, such as `quiz753Lessons`. `context_retrieval.ts` holds `quiz766Lessons` to `quiz778Lessons`. `vibe_coding.ts` holds `quiz783Lessons` to `quiz791Lessons`. `agent_specs.ts` holds `quiz797Lessons` to `quiz808Lessons`. `llm_apis.ts` holds `quiz811Lessons` to `quiz824Lessons`. `ai_workflow.ts` holds `quiz828Lessons` to `quiz839Lessons`. `ai_code_review.ts` exists on 2026-11-27. Nine area files have snake_case names.
  - `index.ts`: `allLessons`, the ordered list of every lesson
  - `groups.ts`: `lessonGroups`, per area, built from the category tuple
  - `boss-fight.ts`: `lessonBanks` per area and `bossQuestions`
  - `lesson-check.ts`: `lessonProblems`, `claimsWithoutLesson`, `stepKeysOf`, `pickedGames`
  - `lesson-view.ts`: `buildLessonView`, `readingOrder`, `nextLessonOf`, `lessonSummaries`, `lessonIndex`, `lessonCountFor`, `areaOf`, `claimsById`
  - `lesson-text.ts`: `sentencesOf`, `sentenceCount`, `wordCount`, `paragraphsOf`, `asidesOf`, `lessonWordCount`, `readMinutes`
- `src/generated/`: `practice-citations.ts`, `folklore-claims.ts` and `citations/<area>.ts` (14 files), written by `scripts/generate-citations.mjs`. Do not edit them.
- Root modules: `game.ts`, `game-runner.ts`, `player.ts`, `turn.ts`, `question.ts`, `statistics.ts`, `mastery-map.ts`, `branch-rating.ts`, `track-rating.ts`, `belief-audit.ts`, `folklore.ts`, `role-track.ts`, and the camelCase files `consoleWrapper.ts` and `displayMessages.ts`.
- `tests/`: one test per module or bank, plus `tests/support/` helpers. The 21 `*-bank.test.ts` files share one shape.
- `test-mbti-manual.js`: an empty stray file at the package root.

## Server Layout

- `src/app.js`: Fastify setup, every route, and session helpers.
- `src/*.js` stores: `session-store`, `session-snapshots`, `session-codec`, `results-repository`, `answered-questions`, `player-tier`, `branch-progress`, `lesson-progress`. Each exports an in-memory class, a Postgres class with a memory fallback, and a `create*` factory.
- `src/auth.js`: token check and player resolution. `src/player-questioner.js`: questioner per player. `src/schema-check.js`: boot-time schema check.
- `migrations/001` to `010`: SQL files. `scripts/migrate.mjs` and `scripts/check-schema.mjs` run them.
- `tests/`: 30 linted files, kebab-case names, `tests/support/` helpers. Some tests `require` built domain files by path (`app.test.js:11-12`, `drafted-topics.test.js:14`).

## Frontend Layout

- `src/pages/GamePage.vue`: the screen state machine. A `currentPage` value and one `v-if` per screen.
- `src/features/lessons/`: `LessonPage.vue`, `LessonList.vue`, `FolkloreList.vue`, game views (`LessonGame`, `GapGuesser`, `DetectiveCase`, `ShipItGame`, `TruthCheckView`, `BossFight`), `EvidenceBadges.vue`, `graphics/` (one component per graphic kind), `lesson-steps.ts`, `lesson-types.ts`. The folder names no area.
- `src/features/role-track/RoleTrack.vue`: the track page, with a Lessons link per branch.
- `src/features/game-over/WeakestTopicLessons.vue`: the results link to lessons.
- `src/lesson-link.ts`, `src/track-link.ts`: URL readers.
- `src/quizzes/<topic>/`: quiz definitions and quiz-specific views. `src/quiz-registry/quiz-registry.ts` resolves them.
- `test/`: mirrors `src/`. A component test takes the PascalCase name of its component (for example `test/features/lessons/LessonPage.test.ts`). 25 test files have such names. `test/support/` holds fetch stubs and mount helpers.

## File Classification

| Category | Examples |
|---|---|
| Model/Entity | `domain/src/lessons/lesson.ts`, `domain/src/question.ts`, `domain/src/role-track.ts`, bank tier files, lesson data files |
| Service/UseCase | `lesson-view.ts`, `boss-fight.ts`, `lesson-check.ts`, questioners, `game.ts` |
| Controller/Handler | `server/src/app.js` |
| Repository/DAO | `server/src/*-progress.js`, `results-repository.js`, `answered-questions.js`, `player-tier.js`, `session-snapshots.js` |
| Utility/Helper | `lesson-text.ts`, `frontend/src/lesson-link.ts`, `lesson-steps.ts` |
| Configuration | `package.json` files, `tsconfig*.json`, `vite.config.ts`, `vercel.json`, `domain/eslint.config.js`, `server/eslint.config.mjs`, `frontend/eslint.config.mjs`, `playwright.config.ts` |
| Middleware | `server/src/auth.js` |
| Test | `domain/tests/`, `server/tests/`, `frontend/test/`, `e2e/` |
| Migration | `server/migrations/*.sql` |
| Static/Asset | `frontend/src/style.css`, `frontend/src/assets/` |
| Generated | `domain/src/generated/*` |

## Code Patterns

- Doc comments name the ticket that made each rule, such as `QUIZ-726`. Many use the `/** ... */` form with `*` line prefixes. unicorn reports the prefixes ("Remove asterisk prefixes") and the block comment shape ("Use a multiline block comment"). Both rules auto-fix (batch B1 in `code-quality-assessment.md`).
- Domain functions are pure and take their data as arguments with defaults, for example `lessonProblems(lessons, citations, groups = lessonGroups)`. Tests inject small fixtures.
- Domain functions and server stores return `null` for an absent value. Tests assert `toBe(null)` or `toBeNull()` against it.
- Short names such as `res`, `i`, `idx` and `args` are common, mostly in tests. `server/tests/app.test.js` uses `res` 59 times.
- Server stores write to memory first, then to Postgres, and log a fallback on error.
- An area is wired by hand in three lesson files, plus a bank import per tier in `boss-fight.ts`. The edits are listed in `dependencies.md`.
- An area file opens with a comment that names its epic and plan note (`docs/notes/<date>-<area>-lesson-plan.md`). Each batch sits under a marker line, `// ---- QUIZ-828: lessons 1 to 3, Productivity & Measurement. ----`, holds one `export const <camelCaseId>: Lesson` per lesson, and ends with `export const quizNNNLessons: readonly Lesson[] = [...]`. A batch holds three lessons, and the last batch can hold two. `ai_workflow.ts` (E58, 35 lessons in twelve batches, QUIZ-828 to QUIZ-839) is the latest file of this shape that a scan read. A marker can name two categories when a batch spans a group boundary, for example `// ---- QUIZ-830: lessons 7 to 9, Productivity & Measurement and Task & Setting Fit. ----`.
- In `groups.ts`, some older entries carry a `// QUIZ-NNN` comment above the ids that each batch added to a group. The `llm_apis` and `ai_workflow` entries carry none.
- A categories file opens with a doc comment that names its ticket, the cut of the lines, and each rejected line with its reason (for example `ai-code-review-categories.ts`, QUIZ-397).
