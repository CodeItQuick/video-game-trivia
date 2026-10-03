# Features — Agent Instructions

Each subdirectory is a single full-page feature component. Features represent one step in the game flow:

```
role-track/     → RoleTrack.vue       (the page the app opens on)
gameplay/       → GamePlay.vue        (question/answer loop)
game-over/      → GameOver.vue        (results summary)
                → Statistics.vue      (per-category breakdown)
user-profile/   → UserProfile.vue     (player history, no way in yet: QUIZ-041)
```

QUIZ-299 deleted `lobby/`. A player starts a sitting from a branch of a role
track, so a new quiz needs a branch in `domain/src/role-track.ts` rather than
a card on a list. A quiz no branch names is *unplaced*: registered, correct,
and reachable by nobody. See `CONTEXT.md`.

## Conventions

- One `.vue` file per feature (no sub-components here — extract reusables to `components/` instead).
- Features receive data via props and emit events upward; they do not reach into sibling features.
- `game-over/` contains generic GameOver and Statistics shells; quiz-specific variants live in `quizzes/<topic>/`.
- When adding a new feature step, add its value to `currentPage` in `pages/GamePage.vue` and render it behind a `v-if`. There is no router: a screen is a value and a branch, and `App.vue` only mounts `GamePage`.
