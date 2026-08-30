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
    <h1 class="text-3xl font-bold mb-4 font-heading">Assessment complete, {{ currentPlayer }}</h1>

    <component
      :is="quizDefinition.gameOverComponent"
      :final-mmr="finalMmr"
      :session-id="sessionId"
      :host-address="hostAddress"
    />

    <!-- One primary action. Reviewing the answers is what the sitting was for,
         so it takes the accent; the other two stay neutral. -->
    <div class="flex flex-col gap-3 mt-8 max-w-md mx-auto">
      <button
        type="button"
        @click="showQuestionHistory = true"
        class="px-8 py-4 text-lg rounded-xl cursor-pointer transition-colors duration-200 font-semibold text-white bg-sage hover:bg-sage-hover"
      >
        Review your answers
      </button>

      <button
        type="button"
        @click="showStatistics = true"
        class="px-8 py-4 text-lg rounded-xl cursor-pointer transition-colors duration-200 font-semibold text-text-primary bg-surface border border-border hover:bg-bg"
      >
        View detailed statistics
      </button>

      <button
        type="button"
        @click="requestNewInstance"
        class="px-8 py-4 text-lg rounded-xl cursor-pointer transition-colors duration-200 font-semibold text-text-primary bg-surface border border-border hover:bg-bg"
      >
        Start another assessment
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
