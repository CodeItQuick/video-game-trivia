<script setup lang="ts">
import { computed } from 'vue';
import QuizHistory from './QuizHistory.vue';
import { attemptsText, dateText, scoreText, spokenScore, type QuizSummary } from '../progress';

/**
QUIZ-1115, QUIZ-1116, QUIZ-1118. Whether a quiz was taken, and how it went.
A check when taken, whatever the score; an empty ring when not. The score is a
number, never a color. `taken` covers a pass stored before attempts were kept,
which has no score to show.
*/
/**
`compact` shows the mark and one word, for a table that shows the scores in their own columns.
`scoresOnly` shows the scores and no mark, beside a button that already says
whether the quiz was taken.
*/
const properties = defineProps<{ summary?: QuizSummary | null; taken?: boolean; label: string; compact?: boolean; scoresOnly?: boolean }>();

const isTaken = computed(() => Boolean(properties.summary) || properties.taken === true);
const markName = computed(() => {
  // QUIZ-1136. In a table the score has its own cell, so the mark does not say it again.
  const legacyState = isTaken.value ? 'passed' : 'not attempted';
  if (properties.compact) {return `${properties.label} ${properties.summary ? 'taken' : legacyState}`;}
  if (properties.summary) {return `${properties.label} taken, latest score ${spokenScore(properties.summary.latest)}`;}
  return isTaken.value ? `${properties.label} passed` : `${properties.label} not attempted`;
});
</script>

<template>
  <div class="quiz-status flex flex-col gap-1">
    <p v-if="scoresOnly && summary" class="quiz-status__latest text-(length:--type-sm)">
      {{ label }}: <strong>{{ scoreText(summary.latest) }}</strong> latest
    </p>
    <div v-if="!scoresOnly" class="flex items-center gap-2">
      <span v-if="isTaken" class="quiz-status__mark quiz-status__mark--taken" role="img" :aria-label="markName">
        <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="8" fill="var(--color-accent-text)" />
          <path d="M4.5 8.5l2.5 2.5 4.5-5.5" fill="none" stroke="var(--color-surface)" stroke-width="2" />
        </svg>
      </span>
      <span v-else class="quiz-status__mark quiz-status__mark--open" role="img" :aria-label="markName">
        <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" fill="none" stroke="var(--color-border-control)" stroke-width="2" />
        </svg>
      </span>
      <span v-if="compact" class="quiz-status__word text-(length:--type-sm)" aria-hidden="true">{{ summary ? 'Taken' : isTaken ? 'Passed' : 'Not attempted' }}</span>
      <span v-else-if="summary" class="quiz-status__latest text-(length:--type-sm)" aria-hidden="true"><strong>{{ scoreText(summary.latest) }}</strong> latest</span>
      <span v-else class="quiz-status__none text-(length:--type-sm) text-text-secondary" aria-hidden="true">{{ isTaken ? 'Passed' : 'Not attempted' }}</span>
    </div>
    <template v-if="summary && !compact">
      <p class="quiz-status__best text-(length:--type-sm) text-text-secondary">
        Best {{ scoreText(summary.best) }} · {{ attemptsText(summary.attempts) }} · {{ dateText(summary.latest.finishedAt) }}
      </p>
      <QuizHistory :summary="summary" :label="label" />
    </template>
  </div>
</template>
