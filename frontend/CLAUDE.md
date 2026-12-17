# Frontend — Agent Instructions

Vue 3 + Vite + TailwindCSS v4 + Reka UI. Tests run with Vitest + jsdom + @vue/test-utils.

## Key Commands

```bash
npm run dev       # Dev server (Vite)
npm run build     # Type-check (vue-tsc) then Vite production build
npm run preview   # Preview production build
npm test          # Vitest (jsdom environment, single run)
```

Run test → build after any change.

## Directory Layout

```
src/
  components/     # Reusable primitives (ButtonGroup, TheNavbar, SimpleCard, SimpleForm)
  features/       # Full-page feature components — see features/AGENTS.md
  quizzes/        # Per-quiz views and definitions — see quizzes/AGENTS.md
  quiz-registry/  # Dynamic quiz type lookup
  pages/          # GamePage.vue, which holds the screen state machine
  assets/         # Static SVGs
  App.vue         # Root component. Mounts GamePage and claims GUID history
  main.ts         # Entry point
```

There is no router. `GamePage.vue` holds a `currentPage` ref and a `v-if` per
screen, and the app opens on the Backend Developer track. `?track=` picks
which track, read once at boot by `track-link.ts`.

## Component Conventions

- Use `<script setup lang="ts">` syntax.
- Style with Tailwind utility classes; use Reka UI for interactive primitives.
- Keep components in `components/` as stateless presentational wrappers.
- Feature components in `features/` own their page-level logic via props/emits — no shared global state across features.

## Adding a New Quiz

1. Add quiz definition and views under `src/quizzes/<topic>/` (see `quizzes/AGENTS.md`).
2. Register the quiz in `src/quiz-registry/`.
3. The domain questioner counterpart must exist in `domain/src/` and be built first.
