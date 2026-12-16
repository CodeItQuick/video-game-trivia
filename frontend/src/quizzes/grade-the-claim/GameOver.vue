<script setup lang="ts">
const props = defineProps<{
  finalMmr: number;
}>();

/**
 * QUIZ-081. The rank names how well the player read the evidence behind a
 * claim, which is the only thing this mode asks about.
 */
const getRankName = (mmr: number): string => {
  if (mmr < 2000) {return 'Takes It On Faith';}
  if (mmr < 2500) {return 'Spots The Weak Ones';}
  if (mmr < 3000) {return 'Weighs The Evidence';}
  if (mmr < 3500) {return 'Reads The Boundary';}
  return '🏆 Grades It Like The Ledger';
};
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the Grade The Claim mode by grading 10 claims!</p>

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
      A grade next to the real one still scored: calling a moderate finding strong misreads how
      far it generalises, which is not the same mistake as calling folklore strong.
    </p>
  </div>
</template>
