<script setup lang="ts">
import type { StatisticsData } from '../statistics-types';
import { getPerformanceClass } from '../statistics-types';

defineProps<{
  stats: StatisticsData;
}>();

const getDifficultyLabel = (difficulty: string): string => {
  const labels: { [key: string]: string } = {
    easy: '🟢 Junior Developer',
    medium: '🟡 Mid-Level Developer',
    hard: '🟠 Senior Developer',
    extreme: '🔴 Staff Developer',
  };
  return labels[difficulty] ?? difficulty;
};
</script>

<template>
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
  <section v-if="stats.difficultyBreakdown" class="stats-section">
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
  <section v-if="stats.strongestTopics.length > 0" class="stats-section">
    <h3>💪 Your Strongest Topics</h3>
    <div class="topic-list">
      <div v-for="topic in stats.strongestTopics" :key="topic.tag" class="topic-item">
        <div class="topic-info">
          <span class="topic-name">{{ topic.tag }}</span>
          <span class="topic-score">{{ topic.correct }}/{{ topic.total }}</span>
        </div>
        <div class="progress-bar small">
          <div class="progress-fill performance-excellent" :style="{ width: `${topic.percentage}%` }"></div>
        </div>
        <span class="topic-percentage">{{ topic.percentage.toFixed(0) }}%</span>
      </div>
    </div>
  </section>

  <!-- Weakest Topics -->
  <section v-if="stats.weakestTopics.length > 0" class="stats-section">
    <h3>📚 Areas for Improvement</h3>
    <div class="topic-list">
      <div v-for="topic in stats.weakestTopics" :key="topic.tag" class="topic-item">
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
  <section v-if="stats.tagPerformance.length > 0" class="stats-section">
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
</template>

<style scoped>
.stats-section {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 1.25rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.stat-card {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 1rem;
  text-align: center;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 700;
  color: #61dafb;
}

.stat-value.positive { color: #68d391; }
.stat-value.negative { color: #fc8181; }

.stat-label {
  font-size: 0.8rem;
  color: #a0aec0;
  margin-top: 0.25rem;
}

.difficulty-list,
.topic-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.difficulty-item,
.topic-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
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
  font-size: 0.95rem;
}

.difficulty-score,
.topic-score {
  font-size: 0.85rem;
  color: #a0aec0;
}

.difficulty-percentage,
.topic-percentage {
  font-size: 0.8rem;
  color: #a0aec0;
  text-align: right;
}

.progress-bar {
  height: 10px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 5px;
  overflow: hidden;
}

.progress-bar.small {
  height: 6px;
}

.progress-fill {
  height: 100%;
  border-radius: 5px;
  transition: width 0.4s ease;
}

.performance-excellent { background: #68d391; }
.performance-good      { background: #63b3ed; }
.performance-average   { background: #f6ad55; }
.performance-poor      { background: #fc8181; }

.all-topics {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.topic-chip {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.8rem;
  font-weight: 500;
}

.topic-chip.performance-excellent { background: rgba(104, 211, 145, 0.2); color: #68d391; }
.topic-chip.performance-good      { background: rgba(99, 179, 237, 0.2);  color: #63b3ed; }
.topic-chip.performance-average   { background: rgba(246, 173, 85, 0.2);  color: #f6ad55; }
.topic-chip.performance-poor      { background: rgba(252, 129, 129, 0.2); color: #fc8181; }

.chip-score {
  opacity: 0.75;
}
</style>
