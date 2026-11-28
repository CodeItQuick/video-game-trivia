# Domain — Agent Instructions

This package contains the core game engine: questions, questioners, game logic, and player/turn state. It is written in TypeScript and compiles to `server/src/dist/`. **Never edit `server/src/dist/` directly.**

## Key Commands

```bash
npm test          # Run Vitest unit tests
npm run build     # Compile TypeScript → server/src/dist/
npm run lint      # ESLint check
npm run lint:fix  # ESLint auto-fix
```

Always run all three (test → build → lint) after any change.

## Architecture

- **Questioners** (`src/*-questioner.ts`) — one class per quiz topic, all implement `questioner-interface.ts`. Created via `questioner-factory.ts` (factory pattern).
- **Question directories** (`src/*-questions/`) — JSON arrays of questions tiered by level (junior / senior / staff / etc.).
- **Game engine** (`src/game.ts`, `src/game-runner.ts`) — turn-based logic, penalty box, coin system.
- **Player / Turn / Statistics** (`src/player.ts`, `src/turn.ts`, `src/statistics.ts`) — state models.

## Adding a New Quiz Topic

1. Create `src/<topic>-questioner.ts` implementing `questioner-interface.ts`.
2. Create `src/<topic>-questions/` with tiered question JSON files.
3. Register the new questioner in `questioner-factory.ts`.
4. Add a corresponding quiz definition in `frontend/src/quizzes/<topic>/`.

## Testing Guidelines

- Tests live in `tests/`. Use Vitest.
- Write tests after production code (per root AGENTS.md feature-building rules).
- When a test fails during refactoring, fix production code — not the test.
