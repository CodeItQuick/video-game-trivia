<script setup lang="ts">
import { computed } from 'vue';
import type { RankBand } from './ranked-game-over';

const properties = defineProps<{
  finalMmr: number;
  quizName: string;
  ranks: RankBand[];
}>();

// The last band is `below: Infinity`, so a rank is always found.
const rankIndex = computed(() => properties.ranks.findIndex(band => properties.finalMmr < band.below));
const rankName = computed(() => properties.ranks[rankIndex.value].title);

// The first three ranks and the last one have their own color. The ranks between them share one.
const LOWER_RANK_COLORS = ['text-incorrect', 'text-rose-text', 'text-amber'];
const rankColor = computed(() => {
  const isTopRank = rankIndex.value === properties.ranks.length - 1;
  return isTopRank ? 'text-rose' : LOWER_RANK_COLORS[rankIndex.value] ?? 'text-accent';
});
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the {{ quizName }} by answering 10 questions!</p>

    <div class="my-8 p-6 max-w-md mx-auto bg-surface border border-border rounded-xl">
      <p class="text-base text-text-secondary mb-2">Your rating:</p>
      <p class="text-5xl text-accent font-bold tabular-nums my-2">{{ finalMmr }}</p>
      <p
        class="text-2xl font-bold mt-2"
        :class="rankColor"
      >
        {{ rankName }}
      </p>
    </div>
  </div>
</template>
