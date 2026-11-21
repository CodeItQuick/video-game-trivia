# Component Inventory

Each heading below is a component name. The Scope of Analysis block in `reverse-engineering-timestamp.md` uses these names verbatim.

## Lesson System (deep coverage)

### Lesson Schema
- **Location**: `domain/src/lessons/lesson.ts`
- **Responsibility**: the `Lesson` type and its parts: `Graphic` (bars, flow, toggle, table, lineup), `Game`, `GapGuesser`, `Detective`, `ShipIt`, `Finding`, `TruthCheck`, `StepKey`.
- **Depends on**: nothing.

### Lesson Registry
- **Location**: `domain/src/lessons/index.ts`
- **Responsibility**: `allLessons`, the ordered list of every lesson from the four area files.
- **Depends on**: `agentic_coding.ts`, `prompting.ts`, `llm_evaluation.ts`, `llm_fundamentals.ts`. A Context & Retrieval batch adds `context_retrieval.ts` here.

### Lesson Groups
- **Location**: `domain/src/lessons/groups.ts`
- **Responsibility**: `lessonGroups`, the groups and reading order per area. Each group title is a bank category.
- **Depends on**: the four `*-categories.ts` tuples. No `context_retrieval` entry exists.

### Lesson Check
- **Location**: `domain/src/lessons/lesson-check.ts`
- **Responsibility**: `lessonProblems` (every design rule as one message per breach) and `claimsWithoutLesson`. Limits: 900 words, 3 to 5 sentences a paragraph, one sentence per apply step, headline 10 words, statement 20 words, badge 8 words, three game rounds, two or more picked games.
- **Depends on**: Lesson View (`claimsById`), Lesson Groups, Lesson Text.

### Lesson Text
- **Location**: `domain/src/lessons/lesson-text.ts`
- **Responsibility**: sentence split (abbreviation aware), word count, paragraphs, asides, read minutes at 200 words a minute.
- **Depends on**: Lesson Schema.

### Lesson View
- **Location**: `domain/src/lessons/lesson-view.ts`
- **Responsibility**: `buildLessonView`, `readingOrder`, `nextLessonOf`, `lessonSummaries`, `lessonIndex`, `lessonCountFor`, `areaOf`, `claimsById`.
- **Depends on**: generated citations, Role Tracks types, Lesson Groups, Lesson Text.

### Boss Fight
- **Location**: `domain/src/lessons/boss-fight.ts`
- **Responsibility**: `lessonBanks` (four tiers per lesson area) and `bossQuestions` (up to five keyed questions, round-robin by claim).
- **Depends on**: the agentic coding, prompting, LLM evaluation and LLM fundamentals tier files. No `context_retrieval` entry exists.

### Area Lesson Files
- **Location**: `domain/src/lessons/agentic_coding.ts`, `prompting.ts`, `llm_evaluation.ts`, `llm_fundamentals.ts`
- **Responsibility**: lesson data. 26, 35, 24 and 29 lessons.
- **Depends on**: Lesson Schema.

### Context Retrieval Bank
- **Location**: `domain/src/context_retrieval_questions/` (`junior.ts`, `mid.ts`, `senior.ts`, `staff.ts`, `context-retrieval-categories.ts`)
- **Responsibility**: 400 questions with two tags each, one a category from `CONTEXT_RETRIEVAL_CATEGORIES`.
- **Depends on**: nothing. Read by Context Retrieval Questioner and Citation Generator.

### Context Retrieval Ledger
- **Location**: `docs/research/practice/context_retrieval.md`
- **Responsibility**: 146 graded claims with boundaries, sources and question keys. Sections: Claims ledger, Research log, Open gaps, Sources.
- **Depends on**: nothing. Read by Citation Generator.

### Citation Generator
- **Location**: `scripts/generate-citations.mjs`, output `domain/src/generated/practice-citations.ts` and `folklore-claims.ts`
- **Responsibility**: inverts ledger keys into `citationsByStem`. `--check` fails the domain build when the output is stale.
- **Depends on**: ledgers, banks, `.claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs`.

### Lesson Build Check
- **Location**: `scripts/check-lessons.mjs`
- **Responsibility**: runs `lessonProblems` on the built domain and prints the untaught claim count per area that has lessons.
- **Depends on**: `server/src/domain/dist`.

### Lesson Routes
- **Location**: `server/src/app.js` (lines 601 to 680)
- **Responsibility**: `GET /api/lessons`, `GET /api/lessons/:id`, `POST /api/lessons/:id/progress`, `GET /api/lesson-index`, `GET /api/folklore`.
- **Depends on**: Lesson Registry, Lesson View, Boss Fight, Role Tracks, Lesson Progress Store, `auth.js`.

### Lesson Progress Store
- **Location**: `server/src/lesson-progress.js`, `server/migrations/010_lesson_progress.sql`
- **Responsibility**: started and completed stamps per player and lesson. Postgres with a memory fallback. Also `forget` and `reassign`.
- **Depends on**: `@neondatabase/serverless`, `DATABASE_URL`.

### Lesson Link
- **Location**: `frontend/src/lesson-link.ts`
- **Responsibility**: reads `?lesson=`, `?step=`, `?lessons=` and `?folklore=`. Never throws.
- **Depends on**: nothing.

### Lesson Steps
- **Location**: `frontend/src/features/lessons/lesson-steps.ts`
- **Responsibility**: the step pages of a lesson in its `order` (one page per finding), and the remembered step in `localStorage`.
- **Depends on**: `lesson-types.ts`.

### Lesson Page
- **Location**: `frontend/src/features/lessons/LessonPage.vue` and its game, graphic and badge views
- **Responsibility**: draws one step at a time, posts progress, links to the next lesson.
- **Depends on**: Lesson Routes, Lesson Steps, `auth-session.ts`, `player-identity.ts`.

### Lesson List
- **Location**: `frontend/src/features/lessons/LessonList.vue`, `FolkloreList.vue`
- **Responsibility**: the cards of one area under group headings, with status.
- **Depends on**: Lesson Routes, `GET /api/track`.

### Weakest Topic Lessons
- **Location**: `frontend/src/features/game-over/WeakestTopicLessons.vue`
- **Responsibility**: on the results screen, links to the lesson group whose title equals a weakest topic tag.
- **Depends on**: `GET /api/statistics`, `GET /api/lessons`.

## Platform

### Role Tracks
- **Location**: `domain/src/role-track.ts`, `frontend/src/features/role-track/RoleTrack.vue`
- **Responsibility**: the two tracks and their branches. The track page shows a Lessons link when `lessonCount` is above zero.
- **Depends on**: Questioner Factory (mutual import, QUIZ-132).

### Questioner Factory
- **Location**: `domain/src/questioners/questioner-factory.ts`, `tiered-questioner.ts`, one questioner per quiz (for example `context-retrieval-questioner.ts`)
- **Responsibility**: builds the questioner for a type string. `TieredQuestioner` serves tiered banks with citations.
- **Depends on**: banks, generated citations, Role Tracks.

### Game Engine
- **Location**: `domain/src/game.ts`, `game-runner.ts`, `player.ts`, `turn.ts`, `question.ts`, `statistics.ts`, `mastery-map.ts`, `branch-rating.ts`, `track-rating.ts`, `belief-audit.ts`, `folklore.ts`
- **Responsibility**: a sitting, its score and its statistics.
- **Depends on**: Questioner Factory.

### Session and Player Stores
- **Location**: `server/src/session-store.js`, `session-snapshots.js`, `session-codec.js`, `results-repository.js`, `answered-questions.js`, `player-tier.js`, `branch-progress.js`, `schema-check.js`
- **Responsibility**: sitting state across serverless instances, results, history, tiers and branch progress.
- **Depends on**: Postgres, migrations 001 to 009.

### Auth
- **Location**: `server/src/auth.js`, `frontend/src/auth.ts`, `auth-session.ts`, `claim-history.ts`, `delete-account.ts`
- **Responsibility**: Auth0 sign-in, token check, player resolution, history claim, account delete.
- **Depends on**: `jose`, `@auth0/auth0-vue`.

### Quiz Registry
- **Location**: `frontend/src/quiz-registry/quiz-registry.ts`, `frontend/src/quizzes/`
- **Responsibility**: quiz definitions and quiz-specific results views.
- **Depends on**: `GamePage.vue`.

## Project Tooling

### Writing-a-Lesson Skill Scripts
- **Location**: `.claude/skills/writing-a-lesson/SKILL.md`, `scripts/claims-without-lesson.mjs`
- **Responsibility**: the lesson writing process in nine steps, and the list of untaught claims of one area.
- **Depends on**: `server/src/domain/dist`.

### Backlog Validator
- **Location**: `.claude/skills/maintaining-the-backlog/SKILL.md`, `scripts/validate-backlog.mjs`, `jira.md`, `NOW.md`
- **Responsibility**: checks that `jira.md` tickets and the summary table agree on status, and that dependencies resolve.
- **Depends on**: `jira.md`.
