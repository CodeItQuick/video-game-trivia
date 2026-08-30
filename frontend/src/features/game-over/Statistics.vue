<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import type { StatisticsData } from '../../quizzes/statistics-types';
import { quizRegistry } from '../../quiz-registry/quiz-registry';
import TagMasteryMap from '../../components/TagMasteryMap.vue';
import CohortRank from '../../components/CohortRank.vue';
import BeliefAudit from '../../components/BeliefAudit.vue';

const props = defineProps<{
  show: boolean;
  sessionId: string;
  hostAddress: string;
  questionerType: string;
}>();

const emit = defineEmits<{
  close: [];
}>();

const stats = ref<StatisticsData | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);

const quizDefinition = computed(() => quizRegistry.find(q => q.questionerType === props.questionerType) ?? quizRegistry[0]!);

const fetchStatistics = async () => {
  error.value = null;
  try {
    loading.value = true;
    const response = await fetch(`${props.hostAddress}/api/statistics?session_id=${props.sessionId}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    stats.value = await response.json();
  } catch (e) {
    error.value = 'Failed to load statistics. Please try again.';
  } finally {
    loading.value = false;
  }
};

watch(() => props.show, (newValue) => {
  if (newValue) {
    fetchStatistics();
  }
}, { immediate: true });
</script>

<template>
  <div
    id="statistics-overlay"
    v-if="show"
    class="fixed inset-0 bg-black/80 flex items-center justify-center z-[1000] p-4"
    @click="emit('close')"
  >
    <div
      id="statistics-modal"
      class="bg-[#1a1a2e] rounded-xl p-8 max-w-[800px] w-full max-h-[90vh] overflow-y-auto relative shadow-[0_4px_20px_rgba(0,0,0,0.5)] text-white [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-white/5 [&::-webkit-scrollbar-track]:rounded [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb:hover]:bg-white/30"
      @click.stop
    >
      <button
        id="close-button"
        class="absolute top-4 right-4 bg-white/10 hover:bg-white/20 border-none text-white text-2xl w-10 h-10 rounded-full cursor-pointer transition-colors duration-200"
        @click="emit('close')"
      >✕</button>

      <h2 class="mt-0 mb-6 text-[#61dafb] text-[2rem]">📊 Performance Statistics</h2>

      <div v-if="loading" class="text-center p-8 text-[#ccc]">Loading statistics...</div>

      <div v-else-if="error" class="flex items-center justify-between p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded text-red-300">
        <span>{{ error }}</span>
        <button
          type="button"
          class="ml-4 px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded transition-colors text-sm"
          @click="fetchStatistics"
        >
          Retry
        </button>
      </div>

      <div v-else-if="stats" class="flex flex-col gap-8">
        <component :is="quizDefinition.statisticsComponent" :stats="stats" />
        <!-- QUIZ-076. One map for every quiz with a bank, rather than a tenth
             section in each of the nine tiered panels. -->
        <TagMasteryMap v-if="stats.tagMastery" :mastery="stats.tagMastery" />
        <!-- QUIZ-077. Absent until the sitting is finished and the bank has
             enough recorded plays to say anything. -->
        <CohortRank
          v-if="stats.cohort"
          :rank="stats.cohort"
          :correct-answers="stats.correctAnswers"
          :total-attempts="stats.totalAttempts"
        />
        <!-- QUIZ-082. Absent for a bank that cites no research; an empty list
             is a clean run and says so. -->
        <BeliefAudit v-if="stats.beliefAudit" :entries="stats.beliefAudit" />
      </div>
    </div>
  </div>
</template>
