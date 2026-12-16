<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { leadershipDimensions, letterLabel, styleName, axisPosition } from './leadership-dimensions';
import type { LeadershipScores } from '../statistics-types';

const properties = defineProps<{
  sessionId: string;
  hostAddress: string;
}>();

const style = ref<string>('');
const scores = ref<LeadershipScores | undefined>();
const error = ref<string | undefined>();

const readableName = computed(() => {
  const name = styleName(style.value);
  return name;
});
const letters = computed(() => {
  const styleLetters = style.value.split('');
  return styleLetters;
});

const fetchLeadershipStyle = async () => {
  error.value = undefined;
  try {
    const statisticsUrl = `${properties.hostAddress}/api/statistics?session_id=${properties.sessionId}`;
    const response = await fetch(statisticsUrl);
    if (!response.ok) {
      const serverErrorMessage = `Server error: ${response.status}`;
      throw new Error(serverErrorMessage);
    }
    const stats = await response.json();
    if (stats.personalityType) {style.value = stats.personalityType;}
    if (stats.personalityScores) {scores.value = stats.personalityScores;}
  } catch {
    error.value = 'Failed to load your leadership style. Please try again.';
  }
};

onMounted(fetchLeadershipStyle);
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the Leadership &amp; Communication Style quiz by answering 24 questions!</p>

    <div v-if="error" class="error-banner mb-4">
      <span>{{ error }}</span>
      <button
        type="button"
        class="error-dismiss"
        @click="fetchLeadershipStyle"
      >
        Retry
      </button>
    </div>

    <div v-else class="my-8 p-8 bg-surface rounded-xl border border-border">
      <p class="text-base text-text-secondary mb-4">Your Leadership Style:</p>
      <p class="text-6xl font-bold my-4 text-sage tracking-widest">{{ style || '...' }}</p>
      <p class="text-2xl font-bold mt-4 text-text-primary">{{ readableName }}</p>

      <div v-if="letters.length === 4" class="flex flex-wrap justify-center gap-2 mt-6">
        <span
          v-for="letter in letters"
          :key="letter"
          class="px-3 py-1 text-sm rounded-full bg-amber/10 text-amber border border-amber/30"
        >
          {{ letterLabel(letter) }}
        </span>
      </div>

      <div v-if="scores" class="mt-8 space-y-4 text-left">
        <div v-for="dimension in leadershipDimensions" :key="dimension.key">
          <div class="flex justify-between text-xs text-text-secondary mb-1">
            <span>{{ dimension.negative.label }}</span>
            <span>{{ dimension.positive.label }}</span>
          </div>
          <div class="relative h-2 rounded-full bg-border">
            <div
              class="absolute top-1/2 h-4 w-1 -translate-y-1/2 rounded bg-amber"
              :style="{ left: `${axisPosition(scores[dimension.key])}%` }"
            ></div>
          </div>
        </div>
      </div>

      <p class="text-sm text-text-secondary mt-6 italic">
        View detailed statistics to see how strongly each dimension leaned.
      </p>
    </div>
  </div>
</template>
