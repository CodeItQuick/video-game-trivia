# Code Structure

## domain/src/lessons/

| File | Kind | Content |
|---|---|---|
| `lesson.ts` | model | The `Lesson` type and its parts: `Graphic`, `Game`, `GapGuesser`, `Detective`, `ShipIt`, `Finding`, `TruthCheck`, `StepKey` |
| `index.ts` | registry | `allLessons`, the one list of every lesson |
| `groups.ts` | config | `lessonGroups`: groups and reading order for each area |
| `lesson-check.ts` | validator | `lessonProblems`, `stepKeysOf`, `pickedGames`, `claimsWithoutLesson` |
| `lesson-text.ts` | utility | sentence split, word count, paragraphs, read minutes |
| `lesson-view.ts` | service | `buildLessonView`, `readingOrder`, `nextLessonOf`, `lessonSummaries`, `lessonIndex`, `areaOf` |
| `boss-fight.ts` | service | `lessonBanks`, `bossQuestions` |
| `agentic_coding.ts`, `prompting.ts`, `llm_evaluation.ts` | content | the lessons of each area, 3,000 to 4,500 lines each |

## Lesson data shape (the fields an author writes)

- `id` (kebab case), `area` (`llm_fundamentals`), `title`, `claimIds`.
- `headings`: `idea`, `show`, `apply`, `close`.
- `idea`: the opening paragraph.
- `show`: one graphic, `alt`, `illustrative`.
- `findings[]`: `heading`, `text`, `claimId`, `check {statement, verdict: True|False|Partly}`, `badge`, optional `withMyth`, optional `aside`.
- Optional: `myth` (a folklore claim), `game` (roulette, 3 rounds), `gapGuesser`, `detective`, `shipIt` (with `hook: true`), `applyIntro` + `apply[]`.
- Exactly one of `close` or `bossFight {notCovered, seeLessonId?}`.
- `order`: each page once. The build order is `['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources']`, with `game` after `idea` and `detective` after `findings`.

## Code patterns

- The newest area file (`llm_evaluation.ts`) marks each batch with a comment `// ---- QUIZ-<n>: lessons a to b, <group>. ----` and exports a batch array (`quiz745Lessons`), which `index.ts` spreads.
- Groups use a typed helper per area, for example `evaluationGroup(title: LLMEvaluationCategory, ...)`, so a group title must be a bank category.
- Doc comments cite the ticket of each rule.

## domain/src/llm_fundamentals_questions/

`junior.ts`, `mid.ts`, `senior.ts`, `staff.ts` export 100 raw questions each: `setup`, `question`, `a`, `b`, `c` (the key), `e`, `mmr`, `tags [category, free tag]`, `explanation`. `llm-fundamentals-categories.ts` exports `LLM_FUNDAMENTALS_CATEGORIES` and `LLMFundamentalsCategory`.

## Frontend and server

- `frontend/src/features/lessons/`: `LessonPage.vue` (step pages), `LessonList.vue`, one component for each game, `graphics/` (one component for each graphic kind), `lesson-steps.ts`, `lesson-types.ts` (a hand copy of the domain types).
- `frontend/src/lesson-link.ts`: URL query parsing.
- `server/src/lesson-progress.js`: progress store.
