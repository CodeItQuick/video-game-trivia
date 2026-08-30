<script setup lang="ts">
import { computed } from 'vue';
import type { StatisticsData, LeadershipScores } from '../statistics-types';
import {
  leadershipDimensions,
  letterLabel,
  styleName,
  axisPosition,
  leanStrength,
} from './leadership-dimensions';

const props = defineProps<{
  stats: StatisticsData;
}>();

const style = computed(() => props.stats.personalityType ?? '');
const scores = computed(() => (props.stats.personalityScores as LeadershipScores | undefined) ?? null);
const readableName = computed(() => styleName(style.value));

/** Each dimension with the pole it leaned to and how far, strongest first. */
const leanings = computed(() => {
  const current = scores.value;
  if (!current) return [];

  return leadershipDimensions
    .map(dimension => {
      const score = current[dimension.key];
      const pole = score >= 0 ? dimension.positive : dimension.negative;
      return {
        key: dimension.key,
        pole: pole.label,
        opposite: (score >= 0 ? dimension.negative : dimension.positive).label,
        score,
        magnitude: Math.abs(score),
        strength: leanStrength(score),
        position: axisPosition(score),
        dimension,
      };
    })
    .sort((a, b) => b.magnitude - a.magnitude);
});

const strongestLean = computed(() => leanings.value[0] ?? null);
const mostBalanced = computed(() => leanings.value[leanings.value.length - 1] ?? null);
</script>

<template>
  <section class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">🧭 Leadership Style</h3>

    <div v-if="!scores" class="text-sm text-text-secondary">
      No leadership profile was recorded for this session.
    </div>

    <template v-else>
      <div class="mb-5">
        <span class="text-3xl font-bold text-amber-400 tracking-widest">{{ style }}</span>
        <span class="ml-3 text-base text-orange-300">{{ readableName }}</span>
      </div>

      <div class="space-y-4">
        <div v-for="lean in leanings" :key="lean.key">
          <div class="flex justify-between items-baseline mb-1">
            <span class="text-sm text-white">{{ lean.pole }}</span>
            <span class="text-[0.75rem] px-2 py-0.5 rounded bg-amber-500/20 text-amber-200">
              {{ lean.strength }}
            </span>
          </div>
          <div class="flex justify-between text-[0.7rem] text-text-secondary mb-1">
            <span>{{ lean.dimension.negative.label }}</span>
            <span>{{ lean.dimension.positive.label }}</span>
          </div>
          <div class="relative w-full h-2 bg-white/[0.08] rounded">
            <div class="absolute left-1/2 top-0 h-2 w-px bg-white/20"></div>
            <div
              class="absolute top-1/2 h-4 w-1 -translate-y-1/2 rounded bg-amber-400"
              :style="{ left: `${lean.position}%` }"
            ></div>
          </div>
        </div>
      </div>
    </template>
  </section>

  <section v-if="scores" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">📌 Where You Lean</h3>
    <div class="space-y-3 text-sm">
      <p v-if="strongestLean" class="text-text-secondary">
        Your clearest preference is
        <span class="text-amber-300">{{ strongestLean.pole }}</span>
        over {{ strongestLean.opposite }}.
      </p>
      <p v-if="mostBalanced" class="text-text-secondary">
        You sit closest to the middle on
        <span class="text-amber-300">{{ mostBalanced.dimension.positive.label }}</span>
        versus {{ mostBalanced.dimension.negative.label }}, so that choice likely
        depends on the situation rather than a fixed habit.
      </p>
      <p class="text-gray-500 text-[0.8rem] italic">
        There is no better or worse end of any dimension. The result describes a
        preference, not an ability.
      </p>
    </div>
  </section>

  <section v-if="style.length === 4" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">🔤 Your Four Letters</h3>
    <div class="flex flex-wrap gap-2">
      <span
        v-for="letter in style.split('')"
        :key="letter"
        class="px-3 py-1 text-sm rounded-full bg-amber-500/20 text-amber-200 border border-amber-500/30"
      >
        {{ letter }} · {{ letterLabel(letter) }}
      </span>
    </div>
  </section>
</template>
