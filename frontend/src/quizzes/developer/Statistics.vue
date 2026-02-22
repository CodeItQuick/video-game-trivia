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
