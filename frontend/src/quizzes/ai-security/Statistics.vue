<script setup lang="ts">
import type { StatisticsData } from '../statistics-types';
import { getPerformanceFillClass, getPerformanceChipClass } from '../statistics-types';

defineProps<{
  stats: StatisticsData;
}>();

const getDifficultyLabel = (difficulty: string): string => {
  const labels: { [key: string]: string } = {
    easy: '🟢 Junior AI Security Engineer',
    medium: '🟡 Mid-level AI Security Engineer',
    hard: '🟠 Senior AI Security Engineer',
    extreme: '🔴 Staff AI Security Engineer',
  };
  return labels[difficulty] ?? difficulty;
};
</script>

<template>
  <!-- Overall Performance -->
  <section class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">📈 Overall Performance</h3>
    <div class="grid grid-cols-3 gap-4">
      <div class="bg-white/[0.08] rounded-lg p-4 text-center tabular-nums">
        <div class="text-[1.75rem] font-bold text-[#61dafb]">{{ stats.correctAnswers }}/{{ stats.totalAttempts }}</div>
        <div class="text-[0.8rem] text-[#a0aec0] mt-1">Questions Answered</div>
      </div>
      <div class="bg-white/[0.08] rounded-lg p-4 text-center tabular-nums">
        <div class="text-[1.75rem] font-bold text-[#61dafb]">{{ stats.accuracyRate.toFixed(1) }}%</div>
        <div class="text-[0.8rem] text-[#a0aec0] mt-1">Accuracy Rate</div>
      </div>
      <div class="bg-white/[0.08] rounded-lg p-4 text-center tabular-nums">
        <div
          :id="stats.totalMmrGained >= 0 ? 'mmr-value-positive' : 'mmr-value-negative'"
          class="text-[1.75rem] font-bold"
          :class="stats.totalMmrGained >= 0 ? 'text-[#68d391]' : 'text-[#fc8181]'"
        >
          {{ stats.totalMmrGained >= 0 ? '+' : '' }}{{ stats.totalMmrGained }}
        </div>
        <div class="text-[0.8rem] text-[#a0aec0] mt-1">Total MMR Change</div>
      </div>
    </div>
  </section>

  <!-- Difficulty Breakdown -->
  <section v-if="stats.difficultyBreakdown" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">🎯 Performance by Difficulty</h3>
    <div class="flex flex-col gap-3">
      <div
        v-for="[difficulty, data] in Object.entries(stats.difficultyBreakdown)"
        :key="difficulty"
        class="flex flex-col gap-1"
      >
        <div class="flex justify-between items-center">
          <span class="font-medium text-[0.95rem]">{{ getDifficultyLabel(difficulty) }}</span>
          <span class="text-[0.85rem] text-[#a0aec0]">{{ data.correct }}/{{ data.total }}</span>
        </div>
        <div class="h-[10px] bg-white/10 rounded-[5px] overflow-hidden">
          <div
            class="h-full rounded-[5px] transition-[width] duration-[400ms] ease-in-out"
            :class="getPerformanceFillClass(data.percentage)"
            :style="{ width: `${data.percentage}%` }"
          ></div>
        </div>
        <div class="text-[0.8rem] text-[#a0aec0] text-right">{{ data.percentage.toFixed(1) }}%</div>
      </div>
    </div>
  </section>

  <!-- Strongest Topics -->
  <section v-if="stats.strongestTopics.length > 0" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">💪 Your Strongest Topics</h3>
    <div class="flex flex-col gap-3">
      <div v-for="topic in stats.strongestTopics" :key="topic.tag" class="flex flex-col gap-1">
        <div class="flex justify-between items-center">
          <span class="font-medium text-[0.95rem]">{{ topic.tag }}</span>
          <span class="text-[0.85rem] text-[#a0aec0]">{{ topic.correct }}/{{ topic.total }}</span>
        </div>
        <div class="h-[6px] bg-white/10 rounded-[5px] overflow-hidden">
          <div class="h-full rounded-[5px] transition-[width] duration-[400ms] ease-in-out bg-[#68d391]" :style="{ width: `${topic.percentage}%` }"></div>
        </div>
        <span class="text-[0.8rem] text-[#a0aec0] text-right">{{ topic.percentage.toFixed(0) }}%</span>
      </div>
    </div>
  </section>

  <!-- Weakest Topics -->
  <section v-if="stats.weakestTopics.length > 0" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">📚 Areas for Improvement</h3>
    <div class="flex flex-col gap-3">
      <div v-for="topic in stats.weakestTopics" :key="topic.tag" class="flex flex-col gap-1">
        <div class="flex justify-between items-center">
          <span class="font-medium text-[0.95rem]">{{ topic.tag }}</span>
          <span class="text-[0.85rem] text-[#a0aec0]">{{ topic.correct }}/{{ topic.total }}</span>
        </div>
        <div class="h-[6px] bg-white/10 rounded-[5px] overflow-hidden">
          <div
            class="h-full rounded-[5px] transition-[width] duration-[400ms] ease-in-out"
            :class="getPerformanceFillClass(topic.percentage)"
            :style="{ width: `${topic.percentage}%` }"
          ></div>
        </div>
        <span class="text-[0.8rem] text-[#a0aec0] text-right">{{ topic.percentage.toFixed(0) }}%</span>
      </div>
    </div>
  </section>

  <!-- All Topics -->
  <section v-if="stats.tagPerformance.length > 0" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">📖 All Topics Covered</h3>
    <div class="flex flex-wrap gap-2">
      <div
        v-for="topic in stats.tagPerformance"
        :key="topic.tag"
        :id="`topic-chip-${topic.tag}`"
        class="flex items-center gap-[0.4rem] px-3 py-[0.3rem] rounded-full text-[0.8rem] font-medium"
        :class="getPerformanceChipClass(topic.percentage)"
      >
        <span :id="`chip-name-${topic.tag}`">{{ topic.tag }}</span>
        <span class="opacity-75">{{ topic.correct }}/{{ topic.total }}</span>
      </div>
    </div>
  </section>
</template>
