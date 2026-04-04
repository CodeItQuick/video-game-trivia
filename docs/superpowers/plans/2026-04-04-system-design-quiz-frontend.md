# System Design Quiz Frontend — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the System Design Quiz to the frontend — lobby button, game-over rank screen, and statistics breakdown — by wiring the existing `SystemDesignQuestioner` into a new quiz definition and registering it in the quiz registry.

**Architecture:** The frontend quiz system is registry-driven: `quizRegistry` in `quiz-registry.ts` lists every quiz; `GameLobby.vue`, `GameOver.vue`, and `Statistics.vue` render dynamically from whatever is in that list. Adding a new quiz requires three new files (definition, `GameOver.vue`, `Statistics.vue`) and one import added to the registry. No changes to feature-level components or the domain/server.

**Tech Stack:** Vue 3, TypeScript, Tailwind CSS, Vitest + Vue Test Utils

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `frontend/src/quizzes/system-design/system-design-quiz.definition.ts` | Quiz metadata registered in `quizRegistry` |
| Create | `frontend/src/quizzes/system-design/GameOver.vue` | MMR-to-rank display for system design |
| Create | `frontend/src/quizzes/system-design/Statistics.vue` | Difficulty + tag breakdown with system design tier labels |
| Modify | `frontend/src/quiz-registry/quiz-registry.ts` | Import and register `systemDesignQuizDefinition` |
| Modify | `frontend/test/features/lobby/GameLobby.test.ts` | Update button-count assertions; add system-design button tests |

> **Build note:** Frontend tests run with `npm test` (vitest + jsdom) inside the `frontend/` directory. No build step is needed to run tests.

---

## Task 1: Update lobby tests to cover the System Design button

**Files:**
- Modify: `frontend/test/features/lobby/GameLobby.test.ts`

The lobby renders one button per quiz in `quizRegistry`. Currently 2 buttons are expected; after registration there will be 3. Update existing count assertions and add system-design-specific tests **before** creating the new files so the tests fail first (TDD).

- [ ] **Step 1: Update the button-count assertion from 2 to 3**

In `frontend/test/features/lobby/GameLobby.test.ts`, find:

```typescript
  it('renders the quiz selection buttons when gameInstance is false', () => {
    const wrapper = mountLobby(false);
    expect(wrapper.findAll('button')).toHaveLength(2);
  });
```

Replace with:

```typescript
  it('renders the quiz selection buttons when gameInstance is false', () => {
    const wrapper = mountLobby(false);
    expect(wrapper.findAll('button')).toHaveLength(3);
  });
```

- [ ] **Step 2: Add a test that the System Design button renders**

After the existing MBTI button test, add:

```typescript
  it('renders the System Design Quiz button', () => {
    const wrapper = mountLobby(false);
    const buttons = wrapper.findAll('button');
    expect(buttons.some(b => b.text().includes('System Design Quiz'))).toBe(true);
  });
```

- [ ] **Step 3: Add fetch tests for the system-design button**

After the existing `calls fetch with the mbti questioner_type param` test, add:

```typescript
  it('calls fetch when the system-design button is clicked', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[2]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('calls fetch with the system-design questioner_type param', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[2]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/?questioner_type=system-design`,
    );
  });

  it('emits gameCreated with questionerType "system-design" when the system-design button is clicked', async () => {
    mockFetchSuccess('session-sd');
    const wrapper = mountLobby();
    await wrapper.findAll('button')[2]?.trigger('click');
    await flushPromises();
    const [, questionerType] = wrapper.emitted('gameCreated')![0] as [string, string];
    expect(questionerType).toBe('system-design');
  });
```

- [ ] **Step 4: Run tests to verify they fail**

```bash
cd frontend && npm test
```

Expected: FAIL — `expected 2 to equal 3` and the new system-design tests also fail (button[2] doesn't exist yet).

---

## Task 2: Create the system-design quiz files and register them

**Files:**
- Create: `frontend/src/quizzes/system-design/system-design-quiz.definition.ts`
- Create: `frontend/src/quizzes/system-design/GameOver.vue`
- Create: `frontend/src/quizzes/system-design/Statistics.vue`
- Modify: `frontend/src/quiz-registry/quiz-registry.ts`

- [ ] **Step 1: Create the definition file**

Create `frontend/src/quizzes/system-design/system-design-quiz.definition.ts`:

```typescript
import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import SystemDesignGameOver from './GameOver.vue';
import SystemDesignStatistics from './Statistics.vue';

export const systemDesignQuizDefinition: QuizDefinition = {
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
};
```

- [ ] **Step 2: Create `GameOver.vue`**

Create `frontend/src/quizzes/system-design/GameOver.vue`:

```vue
<script setup lang="ts">
const props = defineProps<{
  finalMmr: number;
}>();

const getRankName = (mmr: number): string => {
  if (mmr < 2000) return 'Systems Novice';
  if (mmr < 2500) return 'Solutions Architect';
  if (mmr < 3000) return 'Principal Architect';
  if (mmr < 3500) return 'Staff Architect';
  if (mmr < 4000) return 'Distinguished Architect';
  return '🏆 Systems Legend';
};
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the System Design Quiz by answering 10 questions!</p>

    <div class="my-8 p-6 bg-white bg-opacity-5 rounded-lg">
      <p class="text-base text-gray-400 mb-2">Your Final MMR:</p>
      <p class="text-5xl text-teal-400 font-bold my-2">{{ finalMmr }}</p>
      <p
        class="text-2xl font-bold mt-2"
        :class="{
          'text-red-400': finalMmr < 2000,
          'text-orange-400': finalMmr >= 2000 && finalMmr < 2500,
          'text-yellow-400': finalMmr >= 2500 && finalMmr < 3000,
          'text-green-400': finalMmr >= 3000 && finalMmr < 4000,
          'text-pink-400 drop-shadow-[0_0_10px_rgba(255,68,255,1)]': finalMmr >= 4000
        }"
      >
        {{ getRankName(finalMmr) }}
      </p>
    </div>
  </div>
</template>
```

- [ ] **Step 3: Create `Statistics.vue`**

Create `frontend/src/quizzes/system-design/Statistics.vue`:

```vue
<script setup lang="ts">
import type { StatisticsData } from '../statistics-types';
import { getPerformanceFillClass, getPerformanceChipClass } from '../statistics-types';

defineProps<{
  stats: StatisticsData;
}>();

const getDifficultyLabel = (difficulty: string): string => {
  const labels: { [key: string]: string } = {
    easy: '🟢 Architect',
    medium: '🟡 Principal',
    hard: '🟠 Staff',
    extreme: '🔴 Distinguished',
  };
  return labels[difficulty] ?? difficulty;
};
</script>

<template>
  <!-- Overall Performance -->
  <section class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">📈 Overall Performance</h3>
    <div class="grid grid-cols-3 gap-4">
      <div class="bg-white/[0.08] rounded-lg p-4 text-center">
        <div class="text-[1.75rem] font-bold text-[#61dafb]">{{ stats.correctAnswers }}/{{ stats.totalAttempts }}</div>
        <div class="text-[0.8rem] text-[#a0aec0] mt-1">Questions Answered</div>
      </div>
      <div class="bg-white/[0.08] rounded-lg p-4 text-center">
        <div class="text-[1.75rem] font-bold text-[#61dafb]">{{ stats.accuracyRate.toFixed(1) }}%</div>
        <div class="text-[0.8rem] text-[#a0aec0] mt-1">Accuracy Rate</div>
      </div>
      <div class="bg-white/[0.08] rounded-lg p-4 text-center">
        <div
          :id="stats.totalMmrGained >= 0 ? 'mmr-value-positive' : 'mmr-value-negative'"
          class="text-[1.75rem] font-bold"
          :class="stats.totalMmrGained >= 0 ? 'text-[#68d391]' : 'text-[#fc8181]'"
        >
          {{ stats.totalMmrGained >= 0 ? '+' : '' }}{{ stats.totalMmrGained }}
        </div>
        <div class="text-[0.8rem] text-[#a0aec0] mt-1">Total MMR Change</div>
      </div>
    </div>
  </section>

  <!-- Difficulty Breakdown -->
  <section v-if="stats.difficultyBreakdown" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">🎯 Performance by Difficulty</h3>
    <div class="flex flex-col gap-3">
      <div
        v-for="[difficulty, data] in Object.entries(stats.difficultyBreakdown)"
        :key="difficulty"
        class="flex flex-col gap-1"
      >
        <div class="flex justify-between items-center">
          <span class="font-medium text-[0.95rem]">{{ getDifficultyLabel(difficulty) }}</span>
          <span class="text-[0.85rem] text-[#a0aec0]">{{ data.correct }}/{{ data.total }}</span>
        </div>
        <div class="h-[10px] bg-white/10 rounded-[5px] overflow-hidden">
          <div
            class="h-full rounded-[5px] transition-[width] duration-[400ms] ease-in-out"
            :class="getPerformanceFillClass(data.percentage)"
            :style="{ width: `${data.percentage}%` }"
          ></div>
        </div>
        <div class="text-[0.8rem] text-[#a0aec0] text-right">{{ data.percentage.toFixed(1) }}%</div>
      </div>
    </div>
  </section>

  <!-- Strongest Topics -->
  <section v-if="stats.strongestTopics.length > 0" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">💪 Your Strongest Topics</h3>
    <div class="flex flex-col gap-3">
      <div v-for="topic in stats.strongestTopics" :key="topic.tag" class="flex flex-col gap-1">
        <div class="flex justify-between items-center">
          <span class="font-medium text-[0.95rem]">{{ topic.tag }}</span>
          <span class="text-[0.85rem] text-[#a0aec0]">{{ topic.correct }}/{{ topic.total }}</span>
        </div>
        <div class="h-[6px] bg-white/10 rounded-[5px] overflow-hidden">
          <div class="h-full rounded-[5px] transition-[width] duration-[400ms] ease-in-out bg-[#68d391]" :style="{ width: `${topic.percentage}%` }"></div>
        </div>
        <span class="text-[0.8rem] text-[#a0aec0] text-right">{{ topic.percentage.toFixed(0) }}%</span>
      </div>
    </div>
  </section>

  <!-- Weakest Topics -->
  <section v-if="stats.weakestTopics.length > 0" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">📚 Areas for Improvement</h3>
    <div class="flex flex-col gap-3">
      <div v-for="topic in stats.weakestTopics" :key="topic.tag" class="flex flex-col gap-1">
        <div class="flex justify-between items-center">
          <span class="font-medium text-[0.95rem]">{{ topic.tag }}</span>
          <span class="text-[0.85rem] text-[#a0aec0]">{{ topic.correct }}/{{ topic.total }}</span>
        </div>
        <div class="h-[6px] bg-white/10 rounded-[5px] overflow-hidden">
          <div
            class="h-full rounded-[5px] transition-[width] duration-[400ms] ease-in-out"
            :class="getPerformanceFillClass(topic.percentage)"
            :style="{ width: `${topic.percentage}%` }"
          ></div>
        </div>
        <span class="text-[0.8rem] text-[#a0aec0] text-right">{{ topic.percentage.toFixed(0) }}%</span>
      </div>
    </div>
  </section>

  <!-- All Topics -->
  <section v-if="stats.tagPerformance.length > 0" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">📖 All Topics Covered</h3>
    <div class="flex flex-wrap gap-2">
      <div
        v-for="topic in stats.tagPerformance"
        :key="topic.tag"
        :id="`topic-chip-${topic.tag}`"
        class="flex items-center gap-[0.4rem] px-3 py-[0.3rem] rounded-full text-[0.8rem] font-medium"
        :class="getPerformanceChipClass(topic.percentage)"
      >
        <span :id="`chip-name-${topic.tag}`">{{ topic.tag }}</span>
        <span class="opacity-75">{{ topic.correct }}/{{ topic.total }}</span>
      </div>
    </div>
  </section>
</template>
```

- [ ] **Step 4: Register in `quiz-registry.ts`**

In `frontend/src/quiz-registry/quiz-registry.ts`, replace the full file contents with:

```typescript
import type { Component } from 'vue';
import { developerQuizDefinition } from '../quizzes/developer/developer-quiz.definition';
import { mbtiQuizDefinition } from '../quizzes/mbti/mbti-quiz.definition';
import { systemDesignQuizDefinition } from '../quizzes/system-design/system-design-quiz.definition';

export interface QuizDefinition {
  id: string;
  label: string;
  emoji: string;
  buttonColor: string;
  totalQuestions: number;
  questionerType: string;
  showTags: boolean;
  answerStyle: 'multiple-choice' | 'likert';
  autoAdvance: boolean;
  answerCount: number;
  gameOverComponent: Component;
  statisticsComponent: Component;
}

export const quizRegistry: QuizDefinition[] = [
  developerQuizDefinition,
  mbtiQuizDefinition,
  systemDesignQuizDefinition,
];
```

- [ ] **Step 5: Run all frontend tests**

```bash
cd frontend && npm test
```

Expected: all tests PASS. The lobby tests now see 3 buttons and the system-design button tests pass.

- [ ] **Step 6: Commit**

```bash
git add frontend/src/quizzes/system-design/ frontend/src/quiz-registry/quiz-registry.ts frontend/test/features/lobby/GameLobby.test.ts
git commit -m "feat: add System Design Quiz to frontend (QUIZ-018)"
```

---

## Task 3: Verify build

- [ ] **Step 1: Run the TypeScript build**

```bash
cd frontend && npm run build
```

Expected: exits with code 0, no TypeScript errors, dist/ folder produced.

- [ ] **Step 2: Run domain and server tests to confirm nothing regressed**

```bash
cd ../domain && npx vitest run && cd ../server && npx vitest run
```

Expected: 56 domain tests PASS, 35 server tests PASS.
