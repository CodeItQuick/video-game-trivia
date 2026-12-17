# Quizzes — Agent Instructions

Each subdirectory bundles everything specific to one quiz type: its UI views and its data definition.

## Required Files per Quiz

```
<topic>/
  <topic>-quiz.definition.ts   # Quiz metadata, question mappings, scoring config
  GameOver.vue                  # Only if the screen differs; a tiered quiz uses rankedGameOver() from components/
  QuizStatistics.vue            # Only if the panel differs; a tiered quiz uses components/TieredStatistics.vue
```

Shared stat types are defined in `statistics-types.ts` at this directory level — import from there, do not duplicate.

## Adding a New Quiz

Use the `adding-a-quiz` skill. The list below is the frontend half only, and it
is not the whole change: the domain half (bank, questioner, factory
registration, `npm run build` into `server/src/domain/dist/`) lands first and in
its own commit, and two frontend tests know about the quiz list. The skill was
extracted from the commits; this file was not.

1. Create `<topic>/` with the three required files above.
2. Mirror an existing quiz (`agile/` is the plainest).
3. Register the quiz in `src/quiz-registry/`.

Gate it with
`node .claude/skills/adding-a-quiz/scripts/validate-quiz.mjs . <quiz-id>`.

## Conventions

- `GameOver.vue` and `QuizStatistics.vue` receive quiz results as props — keep them presentational.
- The `.definition.ts` file is the single source of truth for quiz labels, categories, and scoring rules for this topic.
- Do not put generic shared logic here; it belongs in `features/game-over/` or `components/`.
