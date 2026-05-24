# Quizzes — Agent Instructions

Each subdirectory bundles everything specific to one quiz type: its UI views and its data definition.

## Required Files per Quiz

```
<topic>/
  <topic>-quiz.definition.ts   # Quiz metadata, question mappings, scoring config
  GameOver.vue                  # Quiz-specific results screen
  Statistics.vue                # Quiz-specific category breakdown
```

Shared stat types are defined in `statistics-types.ts` at this directory level — import from there, do not duplicate.

## Adding a New Quiz

1. Create `<topic>/` with all three required files.
2. Mirror the structure of an existing quiz (e.g., `developer/` or `agile/`).
3. Register the quiz in `src/quiz-registry/`.
4. Ensure the matching questioner exists in `domain/src/<topic>-questioner.ts` and is built.

## Conventions

- `GameOver.vue` and `Statistics.vue` receive quiz results as props — keep them presentational.
- The `.definition.ts` file is the single source of truth for quiz labels, categories, and scoring rules for this topic.
- Do not put generic shared logic here; it belongs in `features/game-over/` or `components/`.
