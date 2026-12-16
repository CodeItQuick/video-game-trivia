<script setup lang="ts">
const props = defineProps<{
  finalMmr: number;
}>();

const getRankName = (mmr: number): string => {
  if (mmr < 2000) {return 'Learning the Basics';}
  if (mmr < 2500) {return 'Junior Developer';}
  if (mmr < 3000) {return 'Mid-Level Developer';}
  if (mmr < 3500) {return 'Senior Developer';}
  if (mmr < 4000) {return 'Staff Engineer';}
  if (mmr < 4500) {return 'Principal Engineer';}
  if (mmr < 5000) {return 'Distinguished Engineer';}
  if (mmr < 5500) {return 'Technical Fellow';}
  return '🏆 Tech Legend';
};
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the Developer Quiz by answering 10 questions!</p>

    <div class="my-8 p-6 max-w-md mx-auto bg-surface border border-border rounded-xl">
      <p class="text-base text-text-secondary mb-2">Your rating:</p>
      <p class="text-5xl text-sage font-bold tabular-nums my-2">{{ finalMmr }}</p>
      <p
        class="text-2xl font-bold mt-2"
        :class="{
          'text-incorrect': finalMmr < 2000,
          'text-rose-text': finalMmr >= 2000 && finalMmr < 3000,
          'text-amber': finalMmr >= 3000 && finalMmr < 4000,
          'text-sage': finalMmr >= 4000 && finalMmr < 5000,
          'text-rose': finalMmr >= 5000
        }"
      >
        {{ getRankName(finalMmr) }}
      </p>
    </div>
  </div>
</template>
