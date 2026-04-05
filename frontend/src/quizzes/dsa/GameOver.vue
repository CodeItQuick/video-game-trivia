<script setup lang="ts">
const props = defineProps<{
  finalMmr: number;
}>();

const getRankName = (mmr: number): string => {
  if (mmr < 2000) return 'Code Apprentice';
  if (mmr < 2500) return 'Junior Developer';
  if (mmr < 3000) return 'Software Engineer';
  if (mmr < 3500) return 'Senior Engineer';
  if (mmr < 4000) return 'Staff Engineer';
  return '🏆 Principal Legend';
};
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the Data Structures & Algorithms Quiz by answering 10 questions!</p>

    <div class="my-8 p-6 bg-white bg-opacity-5 rounded-lg">
      <p class="text-base text-gray-400 mb-2">Your Final MMR:</p>
      <p class="text-5xl text-indigo-400 font-bold my-2">{{ finalMmr }}</p>
      <p
        class="text-2xl font-bold mt-2"
        :class="{
          'text-red-400': finalMmr < 2000,
          'text-orange-400': finalMmr >= 2000 && finalMmr < 2500,
          'text-yellow-400': finalMmr >= 2500 && finalMmr < 3000,
          'text-green-400': finalMmr >= 3000 && finalMmr < 4000,
          'text-pink-400 drop-shadow-[0_0_10px_rgba(255,68,255,1)]': finalMmr >= 4000
        }"
      >
        {{ getRankName(finalMmr) }}
      </p>
    </div>
  </div>
</template>
