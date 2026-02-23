<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import type { StatisticsData } from '../../quizzes/statistics-types';
import DeveloperStatistics from '../../quizzes/developer/Statistics.vue';
import MbtiStatistics from '../../quizzes/mbti/Statistics.vue';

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

const quizStatsComponent = computed(() => {
  if (props.questionerType === 'mbti') return MbtiStatistics;
  return DeveloperStatistics;
});

const fetchStatistics = async () => {
  try {
    loading.value = true;
    stats.value = await fetch(`${props.hostAddress}/api/statistics?session_id=${props.sessionId}`)
      .then(x => x.json());
  } catch (error) {
    console.error('Error fetching statistics:', error);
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
  <div v-if="show" class="statistics-overlay" @click="emit('close')">
    <div class="statistics-modal" @click.stop>
      <button class="close-button" @click="emit('close')">✕</button>

      <h2>📊 Performance Statistics</h2>

      <div v-if="loading" class="loading">Loading statistics...</div>

      <div v-else-if="stats" class="stats-content">
        <component :is="quizStatsComponent" :stats="stats" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.statistics-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.statistics-modal {
  background-color: #1a1a2e;
  border-radius: 12px;
  padding: 2rem;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  color: white;
}

.close-button {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  font-size: 1.5rem;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.2s;
}

.close-button:hover {
  background: rgba(255, 255, 255, 0.2);
}

h2 {
  margin-top: 0;
  margin-bottom: 1.5rem;
  color: #61dafb;
  font-size: 2rem;
}

h3 {
  margin-top: 0;
  margin-bottom: 1rem;
  color: #fff;
  font-size: 1.3rem;
}

.loading {
  text-align: center;
  padding: 2rem;
  color: #ccc;
}

.stats-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.statistics-modal::-webkit-scrollbar { width: 8px; }
.statistics-modal::-webkit-scrollbar-track { background: rgba(255, 255, 255, 0.05); border-radius: 4px; }
.statistics-modal::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.2); border-radius: 4px; }
.statistics-modal::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.3); }
</style>
