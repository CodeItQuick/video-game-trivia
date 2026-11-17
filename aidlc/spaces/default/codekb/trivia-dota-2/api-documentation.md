# API Documentation

## REST routes (server/src/app.js, skimmed)

| Route | Result |
|---|---|
| `GET /api/lessons?area=<area>` | `{ lessons: [{id, title, questionCount, opening, minutes, group, status}], branchId, trackId }`. `status` is `completed`, `started` or null for the player. An unknown area gives an empty list. |
| `GET /api/lessons/:id` | `LessonView` (the lesson plus `claims`, `questionCount`, `branchId`, `trackId`), `questions` when it has a boss fight, and `nextLesson` or null. 404 for an unknown id. |
| `POST /api/lessons/:id/progress` | Body `{completed: boolean}`. Marks started, or completed. Returns `{recorded}`, false with no player id. 401 for a bad token. |
| `GET /api/lesson-index` | `{ [claimId]: [{id, title}] }`, the lessons that teach each claim. |

Player identity: the `player_id` query (browser GUID) or an Auth0 bearer token.

## Client URL contract (frontend/src/lesson-link.ts)

| Query | Meaning |
|---|---|
| `?lesson=<id>&step=<n>` | One lesson at step n. A bad or missing step reads as 1. |
| `?lessons=<area>` | The lesson list of an area. The track page builds it from the branch id with `-` replaced by `_`. |
| `?folklore=<area>` | The folklore list of an area. |

`?lesson=` wins over `?lessons=`.

## Domain functions used by the server

`buildLessonView`, `lessonSummaries`, `lessonCountFor`, `areaOf`, `lessonIndex`, `nextLessonOf` (lesson-view.ts) and `bossQuestions`, `lessonBanks` (boss-fight.ts). Signatures are in `domain/src/lessons/lesson-view.ts` and `boss-fight.ts`.

## Progress store contract (server/src/lesson-progress.js)

`markStarted(playerId, lessonId)`, `markCompleted(playerId, lessonId)`, `statusesFor(playerId, lessonIds)`, `forget(playerId)`, `reassign(from, to)`. Table `lesson_progress (player_id, lesson_id, started_at, completed_at)`. A new area needs no change here.
