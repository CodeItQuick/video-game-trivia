# API Documentation

## HTTP API (`server/src/app.js`)

Every route is under `/api`. Identity comes from `resolvePlayer` in `server/src/auth.js`: a verified Bearer token wins, otherwise `?player_id=` names a browser GUID, and a bad token gets 401.

### Lesson Routes

| Method and path | Input | Output | Notes |
|---|---|---|---|
| `GET /api/lessons` | `area` (ledger area, such as `context_retrieval`), optional identity | `{ lessons: LessonSummary & { status }[], branchId, trackId }` | Unknown area gives `[]` and nulls. `status` is `completed`, `started` or null. QUIZ-540, QUIZ-658 |
| `GET /api/lessons/:id` | lesson id | `LessonView` plus `questions` (when the lesson has `bossFight`) plus `nextLesson` | 404 `Lesson not available` for an unknown id. QUIZ-539, QUIZ-600, QUIZ-657 |
| `POST /api/lessons/:id/progress` | body `{ completed: boolean }`, identity | `{ recorded: boolean }` | `completed: true` marks completed, otherwise started. No identity records nothing. QUIZ-658, QUIZ-660 |
| `GET /api/lesson-index` | none | `Record<claimId, { id, title }[]>` | The lessons for each claim. QUIZ-541 |
| `GET /api/folklore` | `area` | `{ claims, trackId }` | Folklore rows of one area. QUIZ-492 |

`LessonSummary` is `{ id, title, questionCount, opening, minutes, group }`. `LessonView` is the `Lesson` type plus `claims` (`claimId`, `claim`, `grade`, `boundary`, `sources`), `questionCount`, `branchId` and `trackId`.

`GET /api/lessons?area=ai_code_review` gives `[]` today, because no lesson has that area. `areaOf('ai-code-review')` is `ai_code_review`. The routes need no change for a new area. `GET /api/lessons?area=ai_workflow` gives the 35 E58 lessons.

### Track and Quiz Routes

| Method and path | Purpose |
|---|---|
| `GET /api/` | Start a sitting for `questioner_type`. Hidden types (`mbti`) get 404 |
| `GET /api/ask-question`, `GET /api/answer-question`, `GET /api/end-turn` | The sitting loop, by `session_id` |
| `GET /api/statistics` | Statistics of a sitting, including `weakestTopics` |
| `GET /api/results`, `GET /api/results/:sessionId` | Stored results |
| `GET /api/question-history` | Answer history of a player |
| `GET /api/tags` | Tags of a bank for the topic picker |
| `GET /api/track` | A track with its branches, `lessonCount` and `lessonsCompleted` per branch |
| `POST /api/claim` | Move a GUID's history onto an account (QUIZ-136) |
| `DELETE /api/me` | Delete the account data |

## URL Contract (frontend, no router)

`frontend/src/lesson-link.ts` reads the query string in this order:

| Query | Screen |
|---|---|
| `?lesson=<id>&step=<n>` | One lesson at step `n`. A missing or bad step reads as 1 |
| `?lessons=<area>` | The lesson list of one area. `WeakestTopicLessons.vue` adds a `#<group title>` hash that names a group |
| `?folklore=<area>` | The folklore list |
| `?track=<id>` | A role track (`frontend/src/track-link.ts`) |

The branch id uses `-` and the area uses `_`. `RoleTrack.vue` builds `?lessons=` with `branch.id.replace(/-/g, '_')`, and the domain uses `areaOf`.

## Domain Module Contracts (`domain/src/lessons/`)

- `allLessons: readonly Lesson[]`: every lesson, in registration order.
- `lessonGroups: Record<area, LessonGroup[]>`: `LessonGroup` is `{ title, lessonIds }`. The title is a category string of the area bank.
- `lessonBanks: Record<area, RawQuestion[]>`: all four tiers of a bank.
- `bossQuestions(lesson, citations, bank): BossQuestion[]`: at most 5.
- `lessonProblems(lessons, citations, groups?): string[]`: empty means valid. The rules are listed in `component-inventory.md`, "Lesson Check".
- `claimsWithoutLesson(lessons, citations, area): string[]`: sorted ids of strong and moderate claims of the area that key a question and sit in no lesson.

## CLI Contracts

| Command | Effect |
|---|---|
| `node .claude/skills/writing-a-lesson/scripts/claims-without-lesson.mjs <area>` | Prints each untaught claim id, then `<area>: N claims have no lesson`. Exits 1 when the list is empty. Reads `server/src/domain/dist`, so it needs a domain build first. `ai_code_review` printed "ai_code_review: 97 claims have no lesson" and exited 0 at commit 187e9661 |
| `node scripts/check-lessons.mjs` | Prints each lesson problem to stderr and the untaught claim count of each area that has lessons. Exits 1 on any problem. An area with no lesson, such as `ai_code_review` today, prints no count |
| `node scripts/generate-citations.mjs [--check]` | Writes or checks `domain/src/generated/`. `ai_code_review`, `ai_workflow`, `llm_apis`, `vibe_coding` and `agent_specs` are in `ENABLED_AREAS` (`generate-citations.mjs:44`) |
| `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs [jira.md]` | Checks that each `### QUIZ-NNN · Title` ticket matches its summary table row and that each dependency resolves |
