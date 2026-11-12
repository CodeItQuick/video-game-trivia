<script setup lang="ts">
import { computed } from 'vue';
import type { RankBand } from './ranked-game-over';

const props = defineProps<{
  finalMmr: number;
  quizName: string;
  ranks: RankBand[];
}>();

// The last band is `below: Infinity`, so a rank is always found.
const rankName = computed(() => props.ranks.find(rank => props.finalMmr < rank.below)!.title);
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the {{ quizName }} by answering 10 questions!</p>

    <div class="my-8 p-6 max-w-md mx-auto bg-surface border border-border rounded-xl">
      <p class="text-base text-text-secondary mb-2">Your rating:</p>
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
        {{ rankName }}
      </p>
    </div>
  </div>
</template>
