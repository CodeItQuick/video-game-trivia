# QUIZ-018: System Design Quiz — Frontend

**Date:** 2026-04-04
**Ticket:** QUIZ-018 — Build System Design Quiz (domain + frontend)
**Epic:** E4 New Quizzes | Priority: P1
**Depends on:** QUIZ-010 (done), QUIZ-009 (done)

---

## Problem

`SystemDesignQuestioner` and its `'system-design'` factory branch are already implemented (QUIZ-010). The quiz cannot be played yet because there is no frontend definition, no lobby entry, and no result screens. This spec covers the frontend work only.

---

## Design

### Approach

Replicate the developer quiz pattern exactly. The developer quiz is the established template for a `TieredQuestioner`-backed multiple-choice quiz. There is no architectural novelty here — the only work is authoring three new files and adding one import to the registry.

---

## File Map

| Action  | Path                                                                 | Responsibility                          |
|---------|----------------------------------------------------------------------|-----------------------------------------|
| Create  | `frontend/src/quizzes/system-design/system-design-quiz.definition.ts` | Quiz metadata wired into the registry   |
| Create  | `frontend/src/quizzes/system-design/GameOver.vue`                    | MMR rank display for system design      |
| Create  | `frontend/src/quizzes/system-design/Statistics.vue`                  | Difficulty + tag breakdown              |
| Modify  | `frontend/src/quiz-registry/quiz-registry.ts`                        | Register the new definition             |

---

## Components

### `system-design-quiz.definition.ts`

```ts
{
  id: 'system-design',
  label: 'System Design Quiz',
  emoji: '🏗️',
  buttonColor: 'bg-teal-600 hover:bg-teal-700 focus:bg-teal-700',
  totalQuestions: 10,
  questionerType: 'system-design',
  showTags: true,
  answerStyle: 'multiple-choice',
  autoAdvance: false,
  answerCount: 6,
  gameOverComponent: SystemDesignGameOver,
  statisticsComponent: SystemDesignStatistics,
}
```

### `GameOver.vue`

Accepts `finalMmr: number`. Maps MMR to a rank name:

| MMR range   | Rank                   |
|-------------|------------------------|
| < 2000      | Systems Novice         |
| 2000–2499   | Solutions Architect    |
| 2500–2999   | Principal Architect    |
| 3000–3499   | Staff Architect        |
| 3500–3999   | Distinguished Architect|
| ≥ 4000      | 🏆 Systems Legend      |

Visual style matches `developer/GameOver.vue` — MMR in blue, rank coloured by tier (red → orange → yellow → green → pink glow at legend).

### `Statistics.vue`

Accepts `stats: StatisticsData`. Sections (same order as developer):

1. **Overall Performance** — correct/total, accuracy %, MMR change
2. **Performance by Difficulty** — difficulty breakdown bars; labels mapped:
   - `easy` → `🟢 Architect`
   - `medium` → `🟡 Principal`
   - `hard` → `🟠 Staff`
   - `extreme` → `🔴 Distinguished`
3. **Strongest Topics** — top tag performance bars (green)
4. **Areas for Improvement** — weakest tag performance bars (colour by %)
5. **All Topics Covered** — chip cloud (same colour logic as developer)

No new types needed — all data comes from the existing `StatisticsData` interface.

### `quiz-registry.ts`

Add import and push `systemDesignQuizDefinition` into `quizRegistry`.

---

## Testing

- All existing domain tests continue to pass (no domain changes)
- All existing server tests continue to pass (no server changes)
- Manual smoke test: lobby shows teal System Design button → game starts → 10 questions served → GameOver shows rank → Statistics shows difficulty breakdown with correct tier labels
