<script setup lang="ts">
import {ref, watch} from 'vue';

interface TagPerformance {
  tag: string;
  correct: number;
  total: number;
  percentage: number;
}

interface DifficultyStats {
  correct: number;
  total: number;
  percentage: number;
}

interface StatisticsData {
  totalAttempts: number;
  correctAnswers: number;
  incorrectAnswers: number;
  accuracyRate: number;
  totalMmrGained: number;
  tagPerformance: TagPerformance[];
  strongestTopics: TagPerformance[];
  weakestTopics: TagPerformance[];
  difficultyBreakdown: {
    easy: DifficultyStats;
    medium: DifficultyStats;
    hard: DifficultyStats;
    extreme: DifficultyStats;
  };
}

const props = defineProps<{
  show: boolean;
  sessionId: string;
}>();

const emit = defineEmits<{
  close: [];
}>();

const stats = ref<StatisticsData | null>(null);
const loading = ref(true);
const hostAddress = false ? 'http://localhost:3000' : '';

const fetchStatistics = async () => {
  try {
    loading.value = true;
    stats.value = await fetch(`${hostAddress}/api/statistics?session_id=${props.sessionId}`)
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

const getPerformanceClass = (percentage: number): string => {
  if (percentage >= 80) return 'performance-excellent';
  if (percentage >= 60) return 'performance-good';
  if (percentage >= 40) return 'performance-average';
  return 'performance-poor';
};

const getDifficultyLabel = (difficulty: string): string => {
  const labels: { [key: string]: string } = {
    easy: '🟢 Junior Developer',
    medium: '🟡 Mid-Level Developer',
    hard: '🟠 Senior Developer',
    extreme: '🔴 Staff Developer'
  };
  return labels[difficulty] || difficulty;
};
</script>

<template>
  <div v-if="show" class="statistics-overlay" @click="emit('close')">
    <div class="statistics-modal" @click.stop>
      <button class="close-button" @click="emit('close')">✕</button>

      <h2>📊 Performance Statistics</h2>

      <div v-if="loading" class="loading">Loading statistics...</div>

      <div v-else-if="stats" class="stats-content">
        <!-- Overall Performance -->
        <section class="stats-section">
          <h3>📈 Overall Performance</h3>
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-value">{{ stats.correctAnswers }}/{{ stats.totalAttempts }}</div>
              <div class="stat-label">Questions Answered</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">{{ stats.accuracyRate.toFixed(1) }}%</div>
              <div class="stat-label">Accuracy Rate</div>
            </div>
            <div class="stat-card">
              <div class="stat-value" :class="stats.totalMmrGained >= 0 ? 'positive' : 'negative'">
                {{ stats.totalMmrGained >= 0 ? '+' : '' }}{{ stats.totalMmrGained }}
              </div>
              <div class="stat-label">Total MMR Change</div>
            </div>
          </div>
        </section>

        <!-- Difficulty Breakdown -->
        <section class="stats-section">
          <h3>🎯 Performance by Difficulty</h3>
          <div class="difficulty-list">
            <div
              v-for="[difficulty, data] in Object.entries(stats.difficultyBreakdown)"
              :key="difficulty"
              class="difficulty-item"
            >
              <div class="difficulty-header">
                <span class="difficulty-name">{{ getDifficultyLabel(difficulty) }}</span>
                <span class="difficulty-score">{{ data.correct }}/{{ data.total }}</span>
              </div>
              <div class="progress-bar">
                <div
                  class="progress-fill"
                  :class="getPerformanceClass(data.percentage)"
                  :style="{ width: `${data.percentage}%` }"
                ></div>
              </div>
              <div class="difficulty-percentage">{{ data.percentage.toFixed(1) }}%</div>
            </div>
          </div>
        </section>

        <!-- Strongest Topics -->
        <section class="stats-section" v-if="stats.strongestTopics.length > 0">
          <h3>💪 Your Strongest Topics</h3>
          <div class="topic-list">
            <div
              v-for="topic in stats.strongestTopics"
              :key="topic.tag"
              class="topic-item"
            >
              <div class="topic-info">
                <span class="topic-name">{{ topic.tag }}</span>
                <span class="topic-score">{{ topic.correct }}/{{ topic.total }}</span>
              </div>
              <div class="progress-bar small">
                <div
                  class="progress-fill performance-excellent"
                  :style="{ width: `${topic.percentage}%` }"
                ></div>
              </div>
              <span class="topic-percentage">{{ topic.percentage.toFixed(0) }}%</span>
            </div>
          </div>
        </section>

        <!-- Weakest Topics -->
        <section class="stats-section" v-if="stats.weakestTopics.length > 0">
          <h3>📚 Areas for Improvement</h3>
          <div class="topic-list">
            <div
              v-for="topic in stats.weakestTopics"
              :key="topic.tag"
              class="topic-item"
            >
              <div class="topic-info">
                <span class="topic-name">{{ topic.tag }}</span>
                <span class="topic-score">{{ topic.correct }}/{{ topic.total }}</span>
              </div>
              <div class="progress-bar small">
                <div
                  class="progress-fill"
                  :class="getPerformanceClass(topic.percentage)"
                  :style="{ width: `${topic.percentage}%` }"
                ></div>
              </div>
              <span class="topic-percentage">{{ topic.percentage.toFixed(0) }}%</span>
            </div>
          </div>
        </section>

        <!-- All Topics -->
        <section class="stats-section" v-if="stats.tagPerformance.length > 0">
          <h3>📖 All Topics Covered</h3>
          <div class="all-topics">
            <div
              v-for="topic in stats.tagPerformance"
              :key="topic.tag"
              class="topic-chip"
              :class="getPerformanceClass(topic.percentage)"
            >
              <span class="chip-name">{{ topic.tag }}</span>
              <span class="chip-score">{{ topic.correct }}/{{ topic.total }}</span>
            </div>
          </div>
        </section>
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

.stats-section {
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 1.5rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}

.stat-card {
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 1rem;
  text-align: center;
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
  color: #61dafb;
  margin-bottom: 0.5rem;
}

.stat-value.positive {
  color: #4ade80;
}

.stat-value.negative {
  color: #f87171;
}

.stat-label {
  font-size: 0.9rem;
  color: #ccc;
}

.difficulty-list,
.topic-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.difficulty-item,
.topic-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.difficulty-header,
.topic-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.difficulty-name,
.topic-name {
  font-weight: 500;
  color: #fff;
}

.difficulty-score,
.topic-score {
  color: #ccc;
  font-size: 0.9rem;
}

.progress-bar {
  height: 24px;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  overflow: hidden;
}

.progress-bar.small {
  height: 16px;
}

.progress-fill {
  height: 100%;
  transition: width 0.3s ease;
  border-radius: 12px;
}

.performance-excellent {
  background: linear-gradient(90deg, #4ade80, #22c55e);
}

.performance-good {
  background: linear-gradient(90deg, #60a5fa, #3b82f6);
}

.performance-average {
  background: linear-gradient(90deg, #fbbf24, #f59e0b);
}

.performance-poor {
  background: linear-gradient(90deg, #f87171, #ef4444);
}

.difficulty-percentage,
.topic-percentage {
  font-size: 0.85rem;
  color: #ccc;
  text-align: right;
}

.all-topics {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.topic-chip {
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.chip-name {
  font-weight: 500;
}

.chip-score {
  opacity: 0.8;
  font-size: 0.8rem;
}

/* Scrollbar styling */
.statistics-modal::-webkit-scrollbar {
  width: 8px;
}

.statistics-modal::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
}

.statistics-modal::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
}

.statistics-modal::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.3);
}
</style>
