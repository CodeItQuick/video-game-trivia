# Architecture

## Architecture Analysis

### System Overview

The system is three npm packages and a set of root scripts. The `domain` package holds the banks, the questioners, the game engine, the lessons and the generated citations. Its build compiles to `server/src/domain/dist` and then checks every lesson. The Fastify `server` loads the built domain at start, serves the API, and serves the built `frontend` from `server/public`. The Vue `frontend` has no router. It reads query parameters to pick a screen.

### Architectural Style

A modular monolith. One server process serves the API and the static client, and Vercel hosts it as one serverless function (`server/vercel.json`). Lessons and questions are static data compiled into the domain. Only player state (sessions, results, answered questions, tiers, branch progress, lesson progress) goes to Postgres through `@neondatabase/serverless`. Each store falls back to memory when `DATABASE_URL` is not set or a write fails.

### Component Relationships

```mermaid
flowchart LR
  Ledger[docs/research/practice/area ledger] --> Gen[scripts/generate-citations.mjs]
  Bank[domain/src/area_questions] --> Gen
  Gen --> Cit[domain/src/generated/practice-citations.ts]
  Area[domain/src/lessons/area file] --> Index[lessons/index.ts allLessons]
  Index --> Check[lesson-check.ts via scripts/check-lessons.mjs]
  Cit --> Check
  Groups[lessons/groups.ts] --> Check
  Index --> View[lesson-view.ts]
  Groups --> View
  Cit --> View
  Bank --> Boss[boss-fight.ts lessonBanks]
  View --> API[server/src/app.js lesson routes]
  Boss --> API
  Tracks[domain/src/role-track.ts] --> API
  API --> Progress[server/src/lesson-progress.js]
  API --> UI[frontend/src/features/lessons]
  Link[frontend/src/lesson-link.ts] --> UI
```

Text fallback: the ledger and the bank of an area produce the citations file. An area lesson file feeds `allLessons`. The check reads lessons, citations and groups. The view, the boss fight and the role tracks feed the server routes. The server writes progress and feeds the frontend.

### Data Flow

1. A ledger row lists the questions that it keys, as `junior.ts#7:key`. `generate-citations.mjs` inverts that into `citationsByStem`, a map from question stem to claims, grades and sources.
2. A lesson stores claim ids only. `buildLessonView` joins each id with its claim text, grade, boundary and sources, and counts the stems that its claims key in the lesson area.
3. `bossQuestions` picks up to five questions from `lessonBanks[area]`, one for each claim before a second. It sorts the options so that the right answer (`c` in the bank) moves.
4. `readingOrder` and `nextLessonOf` order the lessons of an area by `lessonGroups[area]`. An area with no groups lists its lessons in `allLessons` order under no heading.
5. `GET /api/track` counts lessons per branch with `lessonCountFor(allLessons, areaOf(branch.id))`. The track page shows a Lessons link when the count is above zero.
6. A new lesson area needs no route, schema or frontend change. `areaOf` maps the branch id to the area (`ai-code-review` to `ai_code_review`), and the frontend lesson views take the area from props and the API. The area-specific edits are listed in `dependencies.md`, "Internal Dependencies of the Lesson System".

### Key Design Decisions

- **The build is the gate.** `npm run build` in `domain/` runs `generate-citations.mjs --check`, `tsc`, then `check-lessons.mjs`, which exits 1 on any `lessonProblems` entry. Alternative rejected in practice: a test-only check, which a build could skip.
- **Graphics are data.** A lesson holds no markup. One Vue component draws each graphic `kind` (bars, flow, toggle, table, lineup). Alternative: free HTML in lessons, which the word and claim checks could not read.
- **Claim ids, not question references, in lessons.** The ledger owns the claim-to-question map, so a reworded question cannot break a lesson.
- **Group titles are bank category strings.** The results page maps a weakest topic tag to a lesson group with no extra table.
- **Progress stores ids only.** A reworded lesson keeps its readers. A renamed id loses them (`server/migrations/010_lesson_progress.sql`).
- **Security.** Lesson reads need no identity. Progress writes go through `resolvePlayer`: a verified Auth0 token wins over `?player_id=`, and a bad token gets 401.

### Improvement Opportunities

See `code-quality-assessment.md`. The main items: the per-area hand lists in `index.ts`, `groups.ts` and `boss-fight.ts`, tracked build output, and wrong build paths in the agent instructions.

## Interaction Diagrams

Opening a lesson step:

```mermaid
sequenceDiagram
  participant B as Browser LessonPage.vue
  participant S as server/src/app.js
  participant D as domain dist lessons
  participant P as lesson-progress.js
  B->>S: GET /api/lessons/:id
  S->>D: buildLessonView, bossQuestions, nextLessonOf
  D-->>S: LessonView, boss questions, next lesson
  S-->>B: JSON
  B->>S: POST /api/lessons/:id/progress with completed flag
  S->>P: markStarted or markCompleted
  P-->>S: done, memory fallback on a write error
  S-->>B: recorded flag
```

Text fallback: the page loads the lesson view, then posts progress. The last step marks the lesson completed.

Listing the lessons of a branch:

```mermaid
sequenceDiagram
  participant B as Browser LessonList.vue
  participant S as server/src/app.js
  participant D as domain dist lessons
  participant P as lesson-progress.js
  B->>S: GET /api/lessons?area=ai_code_review
  S->>D: lessonSummaries with groups
  S->>P: statusesFor player and lesson ids
  P-->>S: started, completed or null per id
  S-->>B: lessons with status, branchId, trackId
```

Text fallback: the list page asks for the summaries of one area, and the server adds the status of each lesson for this player. For `ai_code_review` the list is empty until the first batch ships.

Authoring and checking a lesson batch:

```mermaid
flowchart TD
  A[Run claims-without-lesson.mjs for the area] --> B[Group claims by one mechanism]
  B --> C[Write lessons in domain/src/lessons/area file]
  C --> D[Register in index.ts, groups.ts, boss-fight.ts]
  D --> E[npm run build in domain]
  E -->|lesson problems| C
  E -->|clean| F[Read each sentence against its ledger row]
  F --> G[Look at pages at desktop and 375 px]
  G --> H[Stop for the user read]
```

Text fallback: list the claims, write, register, build, fix breaches, read sentences against rows, look at pages, then stop for the user.
