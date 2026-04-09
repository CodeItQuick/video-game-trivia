# GameLobby Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rewrite `GameLobby.vue` to a 2-column card grid using the Option B (Slate + Sage Green) HR palette with Libre Baskerville and DM Sans fonts.

**Architecture:** The component keeps all existing props, emits, and API logic unchanged. Only the template and styles are replaced — no quiz registry changes, no new fields. Google Fonts are loaded via `index.html` preconnect links.

**Tech Stack:** Vue 3, TypeScript, Tailwind CSS v4, Vitest + @vue/test-utils

---

## File Map

| File | Change |
|---|---|
| `frontend/index.html` | Add Google Fonts preconnect + stylesheet link |
| `frontend/src/style.css` | Add CSS custom properties for palette and fonts |
| `frontend/test/features/lobby/GameLobby.test.ts` | Remove 4 stale SimpleCard tests; add 2 heading tests |
| `frontend/src/features/lobby/GameLobby.vue` | Full template + style rewrite (script logic unchanged) |

---

### Task 1: Add Google Fonts

**Files:**
- Modify: `frontend/index.html`
- Modify: `frontend/src/style.css`

- [ ] **Step 1: Add font preconnect and stylesheet links to index.html**

Replace the contents of `frontend/index.html` with:

```html
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Developer Quizzes</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=DM+Sans:wght@400;500;600&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="src/main.ts"></script>
  </body>
</html>
```

- [ ] **Step 2: Add CSS custom properties to style.css**

Replace the contents of `frontend/src/style.css` with:

```css
@import "tailwindcss";

:root {
  --color-bg: #F5F4F1;
  --color-surface: #FFFFFF;
  --color-border: #E0DDD8;
  --color-sage: #4A7C6B;
  --color-sage-hover: #3A6357;
  --color-rose: #C4756A;
  --color-text-primary: #1E2328;
  --color-text-secondary: #6B7280;
  --font-heading: 'Libre Baskerville', Georgia, serif;
  --font-body: 'DM Sans', system-ui, sans-serif;
}

body {
  font-family: var(--font-body);
  background-color: var(--color-bg);
  color: var(--color-text-primary);
}
```

- [ ] **Step 3: Commit**

```bash
git add frontend/index.html frontend/src/style.css
git commit -m "feat: add Google Fonts and CSS custom properties for HR palette"
```

---

### Task 2: Update GameLobby Tests

The existing test file mocks `SimpleCard` and has 4 tests that check SimpleCard props. The redesigned component does not use `SimpleCard`, so those tests will fail. Replace them with heading-based assertions. All other tests (button count, fetch calls, emissions) must remain unchanged and continue to pass.

**Files:**
- Modify: `frontend/test/features/lobby/GameLobby.test.ts`

- [ ] **Step 1: Write the 2 new failing tests**

Open `frontend/test/features/lobby/GameLobby.test.ts`.

Remove these items (they will no longer apply):
1. The entire `vi.mock('../../../src/components/SimpleCard.vue', ...)` block at the top of the file (lines 6–12)
2. The entire `describe('GameLobby – rendering when no game instance exists', ...)` block's last 2 tests — the ones asserting on `card.props('title')` and `card.props('description')` (lines 103–113)
3. The entire `describe('GameLobby – rendering when a game instance is active', ...)` block's last 2 tests — the ones asserting on `card.props('title')` and `card.props('description')` (lines 126–136)

Then add this new describe block after the existing "rendering when no game instance exists" describe block:

```typescript
// ---------------------------------------------------------------------------
// Rendering – header content
// ---------------------------------------------------------------------------

describe('GameLobby – header content', () => {
  it('renders the "Select Your Assessment" heading when no game instance', () => {
    const wrapper = mountLobby(false);
    expect(wrapper.find('h1').text()).toContain('Select Your Assessment');
  });

  it('renders the subtitle text when no game instance', () => {
    const wrapper = mountLobby(false);
    expect(wrapper.text()).toContain('Choose the quiz that matches your role.');
  });
});
```

- [ ] **Step 2: Run tests to confirm new tests fail and all others pass**

```bash
cd frontend && npm test -- --reporter=verbose 2>&1 | tail -30
```

Expected: the 2 new heading tests FAIL (h1 not found in old template), all other tests PASS. If any previously-passing test fails, investigate before continuing.

---

### Task 3: Rewrite GameLobby.vue

**Files:**
- Modify: `frontend/src/features/lobby/GameLobby.vue`

- [ ] **Step 1: Rewrite the component**

Replace the entire contents of `frontend/src/features/lobby/GameLobby.vue` with:

```vue
<template>
  <div class="lobby-page">
    <!-- Page Header -->
    <header class="lobby-header">
      <h1 class="lobby-title">Select Your Assessment</h1>
      <div class="lobby-title-bar" aria-hidden="true"></div>
      <p class="lobby-subtitle">Choose the quiz that matches your role.</p>
    </header>

    <!-- Quiz Grid -->
    <div v-if="!gameInstance" class="quiz-grid">
      <!-- Error banner -->
      <div
        v-if="error"
        class="error-banner"
        role="alert"
      >
        <span>{{ error }}</span>
        <button
          type="button"
          class="error-dismiss"
          @click="error = null"
        >
          Dismiss
        </button>
      </div>

      <!-- Quiz Cards -->
      <div
        v-for="quiz in quizRegistry"
        :key="quiz.id"
        class="quiz-card"
      >
        <div class="quiz-card__accent-bar"></div>

        <div class="quiz-card__body">
          <!-- Left: emoji + label -->
          <div class="quiz-card__left">
            <span class="quiz-card__emoji" aria-hidden="true">{{ quiz.emoji }}</span>
            <h2 class="quiz-card__label">{{ quiz.label }}</h2>
          </div>

          <!-- Right: info chips -->
          <div class="quiz-card__chips">
            <span class="chip">{{ quiz.totalQuestions }} Questions</span>
            <span class="chip">~{{ estimatedTime(quiz) }} min</span>
            <span class="chip">{{ answerStyleLabel(quiz) }}</span>
          </div>
        </div>

        <button
          type="button"
          class="quiz-card__cta"
          :disabled="loadingQuizId === quiz.id"
          @click="requestNewInstance(quiz.questionerType, quiz.id)"
        >
          <span v-if="loadingQuizId === quiz.id" class="cta-spinner" aria-label="Loading"></span>
          <span v-else>Start Assessment</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { quizRegistry } from '../../quiz-registry/quiz-registry';
import type { QuizDefinition } from '../../quiz-registry/quiz-registry';

const props = defineProps<{
  gameInstance: boolean;
  hostAddress: string;
}>();

const emit = defineEmits<{
  gameCreated: [sessionId: string, questionerType: string];
}>();

const error = ref<string | null>(null);
const loadingQuizId = ref<string | null>(null);

const estimatedTime = (quiz: QuizDefinition): number =>
  quiz.answerStyle === 'multiple-choice'
    ? quiz.totalQuestions * 2
    : quiz.totalQuestions * 1;

const answerStyleLabel = (quiz: QuizDefinition): string =>
  quiz.answerStyle === 'multiple-choice' ? 'Multiple Choice' : 'Personality Assessment';

const requestNewInstance = async (questionerType: string, quizId: string) => {
  error.value = null;
  loadingQuizId.value = quizId;
  try {
    const response = await fetch(`${props.hostAddress}/api/?questioner_type=${questionerType}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    const gameInstanceResponse = await response.json();

    if (gameInstanceResponse?.gameInstanceMade && gameInstanceResponse?.sessionId) {
      emit('gameCreated', gameInstanceResponse.sessionId, questionerType);
    }
  } catch {
    error.value = 'Failed to start game. Please try again.';
  } finally {
    loadingQuizId.value = null;
  }
};
</script>

<style scoped>
.lobby-page {
  min-height: 100vh;
  background-color: var(--color-bg);
  padding-bottom: 64px;
}

/* ── Header ── */
.lobby-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 80px;
  padding-bottom: 40px;
  text-align: center;
}

.lobby-title {
  font-family: var(--font-heading);
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0 0 12px;
  line-height: 1.2;
}

.lobby-title-bar {
  width: 48px;
  height: 3px;
  background-color: var(--color-sage);
  border-radius: 2px;
  margin-bottom: 16px;
}

.lobby-subtitle {
  font-family: var(--font-body);
  font-size: 1rem;
  color: var(--color-text-secondary);
  margin: 0;
}

/* ── Grid ── */
.quiz-grid {
  max-width: 896px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

/* ── Error banner ── */
.error-banner {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background-color: #fef2f2;
  border: 1px solid #fca5a5;
  border-radius: 8px;
  color: #b91c1c;
  font-family: var(--font-body);
  font-size: 0.9rem;
}

.error-dismiss {
  margin-left: 16px;
  padding: 4px 12px;
  background-color: #dc2626;
  color: white;
  border: none;
  border-radius: 6px;
  font-family: var(--font-body);
  font-size: 0.8rem;
  cursor: pointer;
  transition: background-color 150ms ease;
}

.error-dismiss:hover {
  background-color: #b91c1c;
}

/* ── Card ── */
.quiz-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  transition: transform 200ms ease, box-shadow 200ms ease;
}

.quiz-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
}

.quiz-card:hover .quiz-card__accent-bar {
  background-color: var(--color-rose);
}

.quiz-card__accent-bar {
  height: 4px;
  width: 100%;
  background-color: var(--color-sage);
  transition: background-color 200ms ease;
  flex-shrink: 0;
}

.quiz-card__body {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 24px;
  flex: 1;
  gap: 12px;
}

.quiz-card__left {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.quiz-card__emoji {
  font-size: 2.5rem;
  line-height: 1;
}

.quiz-card__label {
  font-family: var(--font-heading);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.3;
}

.quiz-card__chips {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex-shrink: 0;
  align-items: flex-end;
}

.chip {
  display: inline-block;
  padding: 2px 8px;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  font-family: var(--font-body);
  font-size: 0.72rem;
  color: var(--color-text-secondary);
  white-space: nowrap;
}

/* ── CTA button ── */
.quiz-card__cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 12px;
  min-height: 44px;
  background-color: var(--color-sage);
  color: white;
  border: none;
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 200ms ease;
}

.quiz-card__cta:hover:not(:disabled) {
  background-color: var(--color-sage-hover);
}

.quiz-card__cta:disabled {
  cursor: not-allowed;
  opacity: 0.8;
}

/* ── Spinner ── */
.cta-spinner {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: white;
  border-radius: 50%;
  animation: lobby-spin 0.6s linear infinite;
}

@keyframes lobby-spin {
  to { transform: rotate(360deg); }
}

/* ── Responsive ── */
@media (max-width: 640px) {
  .lobby-title {
    font-size: 1.8rem;
  }

  .quiz-grid {
    grid-template-columns: 1fr;
    padding: 0 16px;
  }

  .quiz-card__body {
    flex-direction: column;
  }

  .quiz-card__chips {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
  }
}
</style>
```

- [ ] **Step 2: Run all lobby tests**

```bash
cd frontend && npm test -- --reporter=verbose test/features/lobby 2>&1
```

Expected output: all tests in `GameLobby.test.ts` PASS. Note: the test `'renders the quiz selection buttons when gameInstance is false'` expects `findAll('button')` to return 8 buttons — this works because each card has exactly 1 `<button>` (the CTA). Tests click buttons by index 0–7, which maps to the quiz registry order (developer, mbti, system-design, devops, agile, security, dsa, frontend).

- [ ] **Step 3: Run the full test suite**

```bash
cd frontend && npm test 2>&1 | tail -20
```

Expected: all tests pass with 0 failures.

- [ ] **Step 4: Commit**

```bash
git add frontend/src/features/lobby/GameLobby.vue frontend/test/features/lobby/GameLobby.test.ts
git commit -m "feat: redesign GameLobby with HR palette card grid (Option B)"
```
