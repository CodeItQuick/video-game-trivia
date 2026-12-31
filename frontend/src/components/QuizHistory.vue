<script setup lang="ts">
import { dateTimeText, scoreText, type QuizSummary } from '../progress';

/**
QUIZ-1117. Every attempt of one quiz, newest first, behind a disclosure. The
latest and the best are marked in words.
*/
const properties = defineProps<{ summary: QuizSummary; label: string }>();

const marksOf = (index: number): string => {
  const attempt = properties.summary.history[index]!;
  const isLatest = index === 0;
  const { best } = properties.summary;
  const isBest = attempt.finishedAt === best.finishedAt && attempt.correct === best.correct;
  const marks = [isLatest ? 'Latest' : '', isBest ? 'Best' : ''].filter(Boolean);
  return marks.join(', ');
};
</script>

<template>
  <details class="quiz-history text-(length:--type-sm)">
    <summary class="quiz-history__toggle cursor-pointer text-accent-text underline">History<span class="sr-only"> of {{ label }}</span></summary>
    <ol class="quiz-history__list mt-2 flex flex-col gap-1">
      <li v-for="(attempt, index) in summary.history" :key="`${attempt.finishedAt}-${index}`" class="quiz-history__row flex flex-wrap gap-x-3 tabular-nums">
        <span class="text-text-secondary">{{ dateTimeText(attempt.finishedAt) }}</span>
        <span class="font-semibold">{{ scoreText(attempt) }}</span>
        <span v-if="marksOf(index)" class="text-text-secondary">{{ marksOf(index) }}</span>
      </li>
    </ol>
  </details>
</template>
