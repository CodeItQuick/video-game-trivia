﻿<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import Statistics from './Statistics.vue';

const props = defineProps<{
  currentPlayer: string;
  finalMmr: number;
  sessionId: string;
  hostAddress: string;
  questionerType: 'developer' | 'mbti';
}>();

const emit = defineEmits<{
  restart: [];
}>();

const showStatistics = ref(false);
const mbtiType = ref<string>('');

const getRankName = (mmr: number): string => {
  if (mmr < 2000) return 'Learning the Basics';
  if (mmr < 2500) return 'Junior Developer';
  if (mmr < 3000) return 'Mid-Level Developer';
  if (mmr < 3500) return 'Senior Developer';
  if (mmr < 4000) return 'Staff Engineer';
  if (mmr < 4500) return 'Principal Engineer';
  if (mmr < 5000) return 'Distinguished Engineer';
  if (mmr < 5500) return 'Technical Fellow';
  return '🏆 Tech Legend';
};

const getMBTITypeName = (type: string): string => {
  const typeNames: { [key: string]: string } = {
    'INTJ': '🏰 The Architect',
    'INTP': '🔬 The Logician',
    'ENTJ': '⚔️ The Commander',
    'ENTP': '🎪 The Debater',
    'INFJ': '🔮 The Advocate',
    'INFP': '🎨 The Mediator',
    'ENFJ': '🌟 The Protagonist',
    'ENFP': '🎉 The Campaigner',
    'ISTJ': '📚 The Logistician',
    'ISFJ': '🛡️ The Defender',
    'ESTJ': '👔 The Executive',
    'ESFJ': '🤝 The Consul',
    'ISTP': '🔧 The Virtuoso',
    'ISFP': '🎭 The Adventurer',
    'ESTP': '🏃 The Entrepreneur',
    'ESFP': '🎤 The Entertainer'
  };
  return typeNames[type] || type;
};

const isDevQuiz = computed(() => props.questionerType === 'developer');
const isMBTIQuiz = computed(() => props.questionerType === 'mbti');

// Fetch MBTI type from statistics for MBTI quiz
onMounted(async () => {
  if (isMBTIQuiz.value) {
    try {
      const stats = await fetch(`${props.hostAddress}/api/statistics?session_id=${props.sessionId}`).then(x => x.json());

      if (stats.categoryBreakdown) {
        const categories = stats.categoryBreakdown;
        const categoryMap = categories.reduce((acc: any, cat: any) => {
          acc[cat.category] = cat.total;
          return acc;
        }, {});

        // Determine each dimension
        const eVsI = (categoryMap['Extraversion'] || 0) >= (categoryMap['Introversion'] || 0) ? 'E' : 'I';
        const sVsN = (categoryMap['Sensing'] || 0) >= (categoryMap['Intuition'] || 0) ? 'S' : 'N';
        const tVsF = (categoryMap['Thinking'] || 0) >= (categoryMap['Feeling'] || 0) ? 'T' : 'F';
        const jVsP = (categoryMap['Judging'] || 0) >= (categoryMap['Perceiving'] || 0) ? 'J' : 'P';

        mbtiType.value = `${eVsI}${sVsN}${tVsF}${jVsP}`;
      }
    } catch (error) {
      console.error('Error fetching MBTI type:', error);
    }
  }
});

const requestNewInstance = async () => {
  const gameInstanceResponse = await fetch(`${props.hostAddress}/api/`).then(x => x.json());
  console.log(gameInstanceResponse);

  if (gameInstanceResponse?.gameInstanceMade) {
    emit('restart');
  }
};
</script>

<template>
  <div class="p-4 text-center">
    <h1 class="text-3xl font-bold mb-4">Game Over! Congratulations {{ currentPlayer }}!</h1>

    <!-- Developer Quiz Result -->
    <div v-if="isDevQuiz">
      <p class="text-xl my-4">You completed the Developer Quiz by answering 10 questions!</p>

      <div class="my-8 p-6 bg-white bg-opacity-5 rounded-lg">
        <p class="text-base text-gray-400 mb-2">Your Final MMR:</p>
        <p class="text-5xl text-blue-400 font-bold my-2">{{ finalMmr }}</p>
        <p
          class="text-2xl font-bold mt-2"
          :class="{
            'text-red-400': finalMmr < 2000,
            'text-orange-400': finalMmr >= 2000 && finalMmr < 3000,
            'text-yellow-400': finalMmr >= 3000 && finalMmr < 4000,
            'text-green-400': finalMmr >= 4000 && finalMmr < 5000,
            'text-pink-400 drop-shadow-[0_0_10px_rgba(255,68,255,1)]': finalMmr >= 5000
          }"
        >
          {{ getRankName(finalMmr) }}
        </p>
      </div>
    </div>

    <!-- MBTI Quiz Result -->
    <div v-if="isMBTIQuiz">
      <p class="text-xl my-4">You completed the MBTI Personality Quiz by answering 16 questions!</p>

      <div class="my-8 p-8 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg border-2 border-purple-500/30">
        <p class="text-base text-gray-400 mb-4">Your Personality Type:</p>
        <p class="text-6xl font-bold my-4 text-purple-400 tracking-widest">{{ mbtiType || '...' }}</p>
        <p class="text-2xl font-bold mt-4 text-pink-400">
          {{ getMBTITypeName(mbtiType) }}
        </p>
        <p class="text-sm text-gray-400 mt-4 italic">
          View detailed statistics to learn more about your developer personality!
        </p>
      </div>
    </div>

    <div class="flex flex-col gap-4 mt-8 max-w-md mx-auto">
      <button
        type="button"
        @click="showStatistics = true"
        class="px-8 py-4 text-lg border-0 rounded-lg cursor-pointer transition-all duration-300 font-semibold text-white bg-gradient-to-br from-indigo-500 to-purple-600 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(102,126,234,0.4)]"
      >
        View Detailed Statistics
      </button>

      <button
        type="button"
        @click="requestNewInstance"
        class="px-8 py-4 text-lg border-0 rounded-lg cursor-pointer transition-all duration-300 font-semibold text-white bg-gradient-to-br from-pink-400 to-red-500 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(245,87,108,0.4)]"
      >
        Start New Game
      </button>
    </div>

    <Statistics
      :show="showStatistics"
      :session-id="props.sessionId"
      :host-address="props.hostAddress"
      :questioner-type="props.questionerType"
      @close="showStatistics = false"
    />
  </div>
</template>

<style scoped>
/* All styling now uses Tailwind classes */
</style>
