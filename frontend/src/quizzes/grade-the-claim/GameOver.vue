<script setup lang="ts">
const props = defineProps<{
  finalMmr: number;
}>();

/**
 * QUIZ-081. The rank names how well the player read the evidence behind a
 * claim, which is the only thing this mode asks about.
 */
const getRankName = (mmr: number): string => {
  if (mmr < 2000) return 'Takes It On Faith';
  if (mmr < 2500) return 'Spots The Weak Ones';
  if (mmr < 3000) return 'Weighs The Evidence';
  if (mmr < 3500) return 'Reads The Boundary';
  return '🏆 Grades It Like The Ledger';
};
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the Grade The Claim mode by grading 10 claims!</p>

    <div class="my-8 p-6 bg-white bg-opacity-5 rounded-lg">
      <p class="text-base text-gray-400 mb-2">Your Final MMR:</p>
      <p class="text-5xl text-emerald-400 font-bold my-2">{{ finalMmr }}</p>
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
      A grade next to the real one still scored: calling a moderate finding strong misreads how
      far it generalises, which is not the same mistake as calling folklore strong.
    </p>
  </div>
</template>
