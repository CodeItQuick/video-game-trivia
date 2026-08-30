<script setup lang="ts">
import { computed } from 'vue';
import type { CohortRank } from '../quizzes/statistics-types';

/**
 * How this score compares with the plays the bank has recorded. QUIZ-077.
 *
 * Below the threshold the comparison is refused out loud rather than faked.
 * The site's pitch is "here is what was actually measured", and a seeded
 * distribution is the one credibility hit that cannot be taken back.
 */
const props = defineProps<{
  rank: CohortRank;
  correctAnswers: number;
  totalAttempts: number;
}>();

const playsToGo = computed(() => Math.max(props.rank.threshold - props.rank.plays, 0));
</script>

<template>
  <section id="cohort-rank" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">📊 How This Score Compares</h3>

    <p v-if="rank.percentile === null" id="cohort-not-yet" class="m-0 text-[0.95rem] text-[#a0aec0]">
      You scored
      <span class="font-bold text-[#61dafb]">{{ correctAnswers }}/{{ totalAttempts }}</span>.
      This quiz has {{ rank.plays }} recorded
      {{ rank.plays === 1 ? 'play' : 'plays' }}, and needs {{ playsToGo }} more before a
      comparison means anything. Nothing here is estimated.
    </p>

    <p v-else id="cohort-percentile" class="m-0 text-[0.95rem] text-[#a0aec0]">
      You scored
      <span class="font-bold text-[#61dafb]">{{ correctAnswers }}/{{ totalAttempts }}</span>,
      better than
      <span class="font-bold text-[#68d391]">{{ rank.percentile }}%</span>
      of {{ rank.plays }} recorded plays of this quiz.
    </p>
  </section>
</template>
