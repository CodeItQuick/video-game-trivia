<script setup lang="ts">
defineProps<{
  finalMmr: number;
}>();

// A quiz starts at 2000, and ten correct answers of the planned mix end near 3800 (QUIZ-1350).
const getRankName = (mmr: number): string => {
  if (mmr < 2000) {return 'Learning the Basics';}
  if (mmr < 2250) {return 'Junior Developer';}
  if (mmr < 2500) {return 'Mid-Level Developer';}
  if (mmr < 2800) {return 'Senior Developer';}
  if (mmr < 3100) {return 'Staff Engineer';}
  if (mmr < 3300) {return 'Principal Engineer';}
  if (mmr < 3500) {return 'Distinguished Engineer';}
  if (mmr < 3650) {return 'Technical Fellow';}
  return '🏆 Tech Legend';
};
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the Developer Quiz by answering 10 questions!</p>

    <div class="my-8 p-6 max-w-md mx-auto bg-surface border border-border rounded-xl">
      <p class="text-base text-text-secondary mb-2">Your rating:</p>
      <p class="text-5xl text-accent font-bold tabular-nums my-2">{{ finalMmr }}</p>
      <p
        class="text-2xl font-bold mt-2"
        :class="{
          'text-incorrect': finalMmr < 2000,
          'text-rose-text': finalMmr >= 2000 && finalMmr < 2500,
          'text-amber': finalMmr >= 2500 && finalMmr < 3100,
          'text-accent': finalMmr >= 3100 && finalMmr < 3500,
          'text-rose': finalMmr >= 3500
        }"
      >
        {{ getRankName(finalMmr) }}
      </p>
    </div>
  </div>
</template>
