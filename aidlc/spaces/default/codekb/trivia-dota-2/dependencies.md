# Dependencies

## Internal

| From | To | Why |
|---|---|---|
| `domain/src/lessons/<area>.ts` | `lesson.ts` | the `Lesson` type |
| `index.ts` | each area lesson file | `allLessons` |
| `groups.ts` | `<area>_questions/<area>-categories.ts` | group titles are bank categories |
| `boss-fight.ts` | `<area>_questions/{junior,mid,senior,staff}.ts` | `lessonBanks` |
| `lesson-check.ts`, `lesson-view.ts` | `generated/practice-citations.ts` | claim text, grade, boundary, sources, keys |
| `generated/practice-citations.ts` | `docs/research/practice/*.md` and the banks | written by `scripts/generate-citations.mjs` |
| `scripts/check-lessons.mjs`, the skill script | `server/src/domain/dist` | read the built output |
| `server/src/app.js` | `./domain/dist/lessons/*`, `lesson-progress.js` | serve lessons and progress |
| `frontend/src/features/lessons` | the server API | the frontend does not import domain |
| `frontend/src/features/role-track/RoleTrack.vue` | `branch.lessonCount` from `/api/track` | shows the Lessons button when the count is above 0 |
| `frontend/src/features/game-over/WeakestTopicLessons.vue` | `/api/lessons?area=` group titles | points to a group whose title is the weakest tag |

## Order a new area must follow

1. The ledger and the bank exist and the citations file is current (true for `llm_fundamentals`).
2. Add `domain/src/lessons/llm_fundamentals.ts`.
3. Register it in `index.ts`, `lessonBanks` and `lessonGroups`.
4. Update the count literals in `domain/tests/lessons.test.ts`, `server/tests/lessons.test.js` and `server/tests/role-track.test.js` (the last one asserts `{agentic: 26, prompting: 35, evaluation: 24}` today).
5. Build `domain/`, which runs the check.

## External

Fastify, Neon Postgres, Auth0 (identity only), Vue, mermaid, chart.js. See `technology-stack.md`. A lesson batch adds no external dependency.
