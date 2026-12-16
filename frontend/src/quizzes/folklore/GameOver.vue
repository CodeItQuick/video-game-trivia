<script setup lang="ts">
const props = defineProps<{
  finalMmr: number;
}>();

/**
 * QUIZ-080. The rank names how well the player told measured findings from
 * folklore, which is the only thing this mode asks about.
 */
const getRankName = (mmr: number): string => {
  if (mmr < 2000) {return 'Repeats What It Heard';}
  if (mmr < 2500) {return 'Checks Sometimes';}
  if (mmr < 3000) {return 'Asks For The Study';}
  if (mmr < 3500) {return 'Reads The Study';}
  return '🏆 Knows What Was Measured';
};
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the Folklore Hunt by judging 10 sets of claims!</p>

    <div class="my-8 p-6 max-w-md mx-auto bg-surface border border-border rounded-xl">
      <p class="text-base text-text-secondary mb-2">Your rating:</p>
      <p class="text-5xl text-sage font-bold tabular-nums my-2">{{ finalMmr }}</p>
      <p
        class="text-2xl font-bold mt-2"
        :class="{
          'text-incorrect': finalMmr < 2000,
          'text-rose-text': finalMmr >= 2000 && finalMmr < 2500,
          'text-amber': finalMmr >= 2500 && finalMmr < 3000,
          'text-sage': finalMmr >= 3000 && finalMmr < 3500,
          'text-rose': finalMmr >= 3500
        }"
      >
        {{ getRankName(finalMmr) }}
      </p>
    </div>

    <p class="text-sm text-text-secondary">
      Every claim you saw came from the evidence ledgers in
      <code>docs/research/practice/</code>. The unsupported one in each set is graded folklore
      there, and the other three carry their sources.
    </p>
  </div>
</template>
