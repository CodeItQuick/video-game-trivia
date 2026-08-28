<script setup lang="ts">
import { ref, computed } from 'vue';
import Statistics from './Statistics.vue';
import QuestionHistory from './QuestionHistory.vue';
import { quizRegistry } from '../../quiz-registry/quiz-registry';

const props = defineProps<{
  currentPlayer: string;
  finalMmr: number;
  sessionId: string;
  hostAddress: string;
  questionerType: string;
}>();

const emit = defineEmits<{
  restart: [];
}>();

const showStatistics = ref(false);
const showQuestionHistory = ref(false);

const quizDefinition = computed(() => quizRegistry.find(q => q.questionerType === props.questionerType) ?? quizRegistry[0]!);

const requestNewInstance = () => {
  emit('restart');
};
</script>

<template>
  <div class="p-4 text-center">
    <h1 class="text-3xl font-bold mb-4">Game Over! Congratulations {{ currentPlayer }}!</h1>

    <component
      :is="quizDefinition.gameOverComponent"
      :final-mmr="finalMmr"
      :session-id="sessionId"
      :host-address="hostAddress"
    />

    <div class="flex flex-col gap-4 mt-8 max-w-md mx-auto">
      <button
        type="button"
        @click="showQuestionHistory = true"
        class="px-8 py-4 text-lg border-0 rounded-lg cursor-pointer transition-all duration-300 font-semibold text-white bg-gradient-to-br from-sky-500 to-teal-600 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(56,189,248,0.4)]"
      >
        Review Your Answers
      </button>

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

    <QuestionHistory
      :show="showQuestionHistory"
      :session-id="props.sessionId"
      :host-address="props.hostAddress"
      @close="showQuestionHistory = false"
    />
  </div>
</template>

<style scoped>
/* All styling now uses Tailwind classes */
</style>
