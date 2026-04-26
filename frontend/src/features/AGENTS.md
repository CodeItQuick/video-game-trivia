# Features — Agent Instructions

Each subdirectory is a single full-page feature component. Features represent one step in the game flow:

```
lobby/          → GameLobby.vue       (quiz selection)
player-setup/   → PlayerSetup.vue     (enter player names)
gameplay/       → GamePlay.vue        (question/answer loop)
game-over/      → GameOver.vue        (results summary)
              → Statistics.vue       (per-category breakdown)
user-profile/   → UserProfile.vue     (player history)
```

## Conventions

- One `.vue` file per feature (no sub-components here — extract reusables to `components/` instead).
- Features receive data via props and emit events upward; they do not reach into sibling features.
- `game-over/` contains generic GameOver and Statistics shells; quiz-specific variants live in `quizzes/<topic>/`.
- When adding a new feature step, register the route in `pages/GamePage.vue` and update `App.vue` navigation if needed.
