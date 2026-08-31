<script setup lang="ts">
defineProps<{
  finalMmr: number;
}>();

/**
 * The rating this sitting earns for the whole role, not for one bank. QUIZ-132.
 *
 * The bands match the four tiers the branch banks are written to, so a player
 * who reads "Senior Backend Developer" here and "Senior" on a branch node is
 * being told the same thing twice rather than two different things.
 */
const getRankName = (mmr: number): string => {
  if (mmr < 2000) return 'Aspiring Backend Developer';
  if (mmr < 2500) return 'Junior Backend Developer';
  if (mmr < 3000) return 'Backend Developer';
  if (mmr < 3500) return 'Senior Backend Developer';
  if (mmr < 4000) return 'Staff Backend Developer';
  return '🏆 Principal Backend Developer';
};
</script>

<template>
  <div>
    <p class="text-xl my-4">You sat the Backend Developer test: ten questions across the whole role.</p>

    <div class="my-8 p-6 max-w-md mx-auto bg-surface border border-border rounded-xl">
      <p class="text-base text-text-secondary mb-2">Your Final MMR:</p>
      <p class="text-5xl text-sage font-bold tabular-nums my-2">{{ finalMmr }}</p>
      <p
        class="text-2xl font-bold mt-2"
        :class="{
          'text-red-700': finalMmr < 2000,
          'text-orange-700': finalMmr >= 2000 && finalMmr < 2500,
          'text-amber-700': finalMmr >= 2500 && finalMmr < 3000,
          'text-sage': finalMmr >= 3000 && finalMmr < 4000,
          'text-rose': finalMmr >= 4000
        }"
      >
        {{ getRankName(finalMmr) }}
      </p>
    </div>
  </div>
</template>
