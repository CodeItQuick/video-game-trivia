<script setup lang="ts">
/**
QUIZ-1407. The head of Bet, Play and Decide: the subject, the title and the marks. An
earlier mark leads back to its step. `ground` is what the head stands on. `large` is the
title size of a split panel. Without `current` it draws no marks, as in the boss fight.
*/
import { computed, inject } from 'vue';
import { withTrack } from '../../../lesson-link';
import type { LessonView } from '../lesson-types';
import { LESSON_NAVIGATION, PLAIN_NAVIGATION } from './lesson-navigation';
import { PLAY_MARKS, type PlayStep } from './play-steps';

const { lesson, current, ground = 'dark', large = false } = defineProps<{
  lesson: LessonView;
  current?: PlayStep;
  ground?: 'dark' | 'light';
  large?: boolean;
}>();

const navigation = inject(LESSON_NAVIGATION, PLAIN_NAVIGATION);

const marks = computed(() => {
  if (!current) {return [];}
  const present = PLAY_MARKS.filter(mark => lesson.order.includes(mark.key));
  const currentIndex = present.findIndex(mark => mark.key === current);
  const placed = present.map((mark, index) => ({
    ...mark,
    stepIndex: lesson.order.indexOf(mark.key),
    isEarlier: index < currentIndex,
    isCurrent: index === currentIndex,
  }));
  // One mark alone says nothing about where the player is.
  return placed.length > 1 ? placed : [];
});
</script>

<template>
  <header class="lesson-head" :class="[`lesson-head--${ground}`, { 'lesson-head--large': large, 'lesson-head--row': current === 'bet' }]">
    <div>
      <p class="lesson-head__subject">
        <a :href="withTrack(`?lessons=${lesson.area}`, lesson.trackId)" class="lesson-list-link">{{ lesson.branchLabel ?? 'All lessons' }}</a>
      </p>
      <component :is="current === 'decide' ? 'h1' : 'p'" class="lesson-head__title">{{ lesson.title }}</component>
    </div>
    <ol v-if="marks.length > 0" class="lesson-head__marks" aria-label="Parts of this lesson">
      <li v-for="mark in marks" :key="mark.key" class="lesson-head__mark" :class="{ 'lesson-head__mark--reached': mark.isEarlier || mark.isCurrent }">
        <a v-if="mark.isEarlier" :href="navigation.stepHref(mark.stepIndex)" @click="navigation.goToStep($event, mark.stepIndex)">{{ mark.label }}</a>
        <span v-else :aria-current="mark.isCurrent ? 'step' : undefined">{{ mark.label }}</span>
      </li>
    </ol>
  </header>
</template>

<style scoped>
.lesson-head {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.lesson-head__subject {
  color: var(--cover-light);
}

/* The gray of a white page is too weak on a light cover, and so is the highlight below. */
.lesson-head--light .lesson-head__subject {
  color: inherit;
}

.lesson-head__subject a:hover {
  text-decoration: underline;
}

.lesson-head__title {
  font-size: 1.375rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.lesson-head__marks {
  display: flex;
  gap: 22px;
  font-size: 1rem;
}

.lesson-head__mark {
  padding-bottom: 6px;
  border-bottom: 4px solid var(--cover-mid);
  font-weight: 500;
}

.lesson-head__mark--reached {
  border-color: var(--cover-highlight);
}

.lesson-head--light .lesson-head__mark {
  border-color: color-mix(in srgb, currentcolor 25%, transparent);
}

.lesson-head--light .lesson-head__mark--reached {
  border-color: var(--cover-base);
}

/* Room for a finger, with nothing moved. */
.lesson-head a {
  position: relative;
}

.lesson-head a::after {
  content: '';
  position: absolute;
  inset: -10px;
}

.lesson-head__mark [aria-current] {
  font-weight: 700;
}

.lesson-head__mark a:hover {
  text-decoration: underline;
}

@media (min-width: 1024px) {
  .lesson-head {
    gap: 20px;
  }

  .lesson-head--row {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
  }

  .lesson-head__title {
    font-size: 1.5rem;
  }

  .lesson-head--large .lesson-head__title {
    font-size: 1.875rem;
    line-height: 1.15;
    letter-spacing: -0.02em;
  }
}
</style>
