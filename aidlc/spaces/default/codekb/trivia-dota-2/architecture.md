# Architecture

## Architecture Analysis

### System Overview

Lessons are typed data in the `domain` package. The domain build compiles them into `server/src/domain/dist` and then checks every lesson against the design rules. The Fastify server loads the built lessons once at start and serves them with their ledger claims. The Vue frontend draws each lesson as step pages and records progress through the server.

### Architectural Style

A monolith in three npm packages (domain library, server, frontend). Lessons are static data, not database rows. Only lesson progress is stored, in Postgres or in memory.

### Component Relationships

```mermaid
flowchart LR
  Ledger[docs/research/practice/llm_fundamentals.md] --> Gen[scripts/generate-citations.mjs]
  Bank[domain/src/llm_fundamentals_questions] --> Gen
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
  API --> Progress[server/src/lesson-progress.js]
  API --> UI[frontend/src/features/lessons]
  Link[frontend/src/lesson-link.ts] --> UI
```

Text fallback: the ledger and the bank produce the citations file. The area lesson file feeds `allLessons`. The check reads lessons, citations and groups. The view and the boss fight feed the server routes. The server feeds the frontend and writes progress.

### Data Flow

1. A lesson stores claim ids only, never question references. The citations file maps each question stem to its claims, grades and sources.
2. `buildLessonView` joins the lesson with claim text, grade, boundary and sources, and counts the questions that its claims key.
3. `bossQuestions` picks up to five bank questions keyed by the lesson's claims, one for each claim before a second, from `lessonBanks[area]`.
4. `readingOrder` and `nextLessonOf` order lessons by `lessonGroups[area]`. An area with no groups lists lessons in `allLessons` order under no heading.

### Key Design Decisions

- Graphics are data, and one component draws each `kind` (bars, flow, toggle, table, lineup). A lesson holds no markup.
- The build is the gate: `npm run build` in `domain/` fails on each lesson rule breach.
- Group titles are bank category strings, so the results page can map a weakest topic to a lesson group.
- Progress stores only lesson ids, so a reworded lesson keeps its readers.

### Improvement Opportunities

See `code-quality-assessment.md`.

## Interaction Diagrams

Opening a lesson step:

```mermaid
sequenceDiagram
  participant B as Browser (LessonPage.vue)
  participant S as server/src/app.js
  participant D as domain/dist lessons
  participant P as lesson-progress.js
  B->>S: GET /api/lessons/:id
  S->>D: buildLessonView, bossQuestions, nextLessonOf
  D-->>S: LessonView + boss questions + next lesson
  S-->>B: JSON
  B->>S: POST /api/lessons/:id/progress {completed}
  S->>P: markStarted or markCompleted
  P-->>S: done (falls back to memory on a write error)
  S-->>B: {recorded}
```

Text fallback: the page loads the lesson view, then posts progress. The last step marks the lesson completed.

Authoring and checking a batch:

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
