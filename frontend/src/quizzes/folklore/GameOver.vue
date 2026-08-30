<script setup lang="ts">
const props = defineProps<{
  finalMmr: number;
}>();

/**
 * QUIZ-080. The rank names how well the player told measured findings from
 * folklore, which is the only thing this mode asks about.
 */
const getRankName = (mmr: number): string => {
  if (mmr < 2000) return 'Repeats What It Heard';
  if (mmr < 2500) return 'Checks Sometimes';
  if (mmr < 3000) return 'Asks For The Study';
  if (mmr < 3500) return 'Reads The Study';
  return '🏆 Knows What Was Measured';
};
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the Folklore Hunt by judging 10 sets of claims!</p>

    <div class="my-8 p-6 bg-white bg-opacity-5 rounded-lg">
      <p class="text-base text-gray-400 mb-2">Your Final MMR:</p>
      <p class="text-5xl text-amber-400 font-bold my-2">{{ finalMmr }}</p>
      <p
        class="text-2xl font-bold mt-2"
        :class="{
          'text-red-400': finalMmr < 2000,
          'text-orange-400': finalMmr >= 2000 && finalMmr < 2500,
          'text-yellow-400': finalMmr >= 2500 && finalMmr < 3000,
          'text-green-400': finalMmr >= 3000 && finalMmr < 3500,
          'text-pink-400 drop-shadow-[0_0_10px_rgba(255,68,255,1)]': finalMmr >= 3500
        }"
      >
        {{ getRankName(finalMmr) }}
      </p>
    </div>

    <p class="text-sm text-gray-400">
      Every claim you saw came from the evidence ledgers in
      <code>docs/research/practice/</code>. The unsupported one in each set is graded folklore
      there, and the other three carry their sources.
    </p>
  </div>
</template>
