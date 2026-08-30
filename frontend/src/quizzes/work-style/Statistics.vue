<script setup lang="ts">
import { computed } from 'vue';
import type { StatisticsData } from '../statistics-types';
import { getPerformanceFillClass, getPerformanceChipClass } from '../statistics-types';
import { toFactorScores, describeFactorBand } from './work-style-factors';

const props = defineProps<{
  stats: StatisticsData;
}>();

const factors = computed(() => toFactorScores(props.stats.personalityScores));

const rankedFactors = computed(() => [...factors.value].sort((a, b) => b.score - a.score));
const strongestFactors = computed(() => rankedFactors.value.slice(0, 3));
const developmentAreas = computed(() => rankedFactors.value.slice(-3).reverse());
</script>

<template>
  <!-- Nine-Factor Profile -->
  <section class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">🧭 Nine-Factor Profile</h3>
    <div class="space-y-4">
      <div v-for="factor in factors" :key="factor.slug">
        <div class="flex justify-between items-baseline mb-1">
          <span class="text-sm text-white">{{ factor.label }}</span>
          <span class="text-[0.75rem] px-2 py-0.5 rounded" :class="getPerformanceChipClass(factor.score)">
            {{ factor.score }} — {{ describeFactorBand(factor.score) }}
          </span>
        </div>
        <div class="w-full h-2 bg-white/[0.08] rounded">
          <div
            class="h-2 rounded transition-all"
            :class="getPerformanceFillClass(factor.score)"
            :style="{ width: `${factor.score}%` }"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- Strongest and Development Areas -->
  <section class="bg-white/5 rounded-lg p-5 mt-5">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <h3 class="mt-0 mb-3 text-white text-[1.1rem]">💪 Strongest Factors</h3>
        <ul class="space-y-2 list-none p-0 m-0">
          <li
            v-for="factor in strongestFactors"
            :key="factor.slug"
            class="flex justify-between text-[0.85rem] text-[#a0aec0]"
          >
            <span>{{ factor.label }}</span>
            <span class="text-white">{{ factor.score }}</span>
          </li>
        </ul>
      </div>
      <div>
        <h3 class="mt-0 mb-3 text-white text-[1.1rem]">🌱 Development Areas</h3>
        <ul class="space-y-2 list-none p-0 m-0">
          <li
            v-for="factor in developmentAreas"
            :key="factor.slug"
            class="flex justify-between text-[0.85rem] text-[#a0aec0]"
          >
            <span>{{ factor.label }}</span>
            <span class="text-white">{{ factor.score }}</span>
          </li>
        </ul>
      </div>
    </div>

    <p class="text-[0.8rem] text-[#a0aec0] italic mt-5 mb-0">
      Each factor is scored from 3 of the 95 questions in the bank, drawn at random for this sitting.
      Scores are indicative rather than precise, and a repeat sitting will draw different questions.
    </p>
  </section>
</template>