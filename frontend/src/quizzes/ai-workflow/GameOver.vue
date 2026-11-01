<script setup lang="ts">
const props = defineProps<{
  finalMmr: number;
}>();

const getRankName = (mmr: number): string => {
  if (mmr < 2000) return 'Aspiring AI Pair Programmer';
  if (mmr < 2500) return 'Junior AI Pair Programmer';
  if (mmr < 3000) return 'Mid-level AI Pair Programmer';
  if (mmr < 3500) return 'Senior AI Pair Programmer';
  if (mmr < 4000) return 'Staff AI Pair Programmer';
  return '🏆 Workflow Architect';
};
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the AI-Assisted Workflow Quiz by answering 10 questions!</p>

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
