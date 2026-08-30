<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { leadershipDimensions, letterLabel, styleName, axisPosition } from './leadership-dimensions';
import type { LeadershipScores } from '../statistics-types';

const props = defineProps<{
  sessionId: string;
  hostAddress: string;
}>();

const style = ref<string>('');
const scores = ref<LeadershipScores | null>(null);
const error = ref<string | null>(null);

const readableName = computed(() => styleName(style.value));
const letters = computed(() => style.value.split(''));

const fetchLeadershipStyle = async () => {
  error.value = null;
  try {
    const response = await fetch(`${props.hostAddress}/api/statistics?session_id=${props.sessionId}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    const stats = await response.json();
    if (stats.personalityType) style.value = stats.personalityType;
    if (stats.personalityScores) scores.value = stats.personalityScores;
  } catch {
    error.value = 'Failed to load your leadership style. Please try again.';
  }
};

onMounted(fetchLeadershipStyle);
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the Leadership &amp; Communication Style quiz by answering 24 questions!</p>

    <div v-if="error" class="flex items-center justify-between p-4 mb-4 bg-red-500 bg-opacity-20 border border-red-500 rounded text-red-300">
      <span>{{ error }}</span>
      <button
        type="button"
        class="ml-4 px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded transition-colors text-sm"
        @click="fetchLeadershipStyle"
      >
        Retry
      </button>
    </div>

    <div v-else class="my-8 p-8 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-lg border-2 border-amber-500/30">
      <p class="text-base text-gray-400 mb-4">Your Leadership Style:</p>
      <p class="text-6xl font-bold my-4 text-amber-400 tracking-widest">{{ style || '...' }}</p>
      <p class="text-2xl font-bold mt-4 text-orange-400">{{ readableName }}</p>

      <div v-if="letters.length === 4" class="flex flex-wrap justify-center gap-2 mt-6">
        <span
          v-for="letter in letters"
          :key="letter"
          class="px-3 py-1 text-sm rounded-full bg-amber-500/20 text-amber-200 border border-amber-500/30"
        >
          {{ letterLabel(letter) }}
        </span>
      </div>

      <div v-if="scores" class="mt-8 space-y-4 text-left">
        <div v-for="dimension in leadershipDimensions" :key="dimension.key">
          <div class="flex justify-between text-xs text-gray-400 mb-1">
            <span>{{ dimension.negative.label }}</span>
            <span>{{ dimension.positive.label }}</span>
          </div>
          <div class="relative h-2 rounded-full bg-gray-700">
            <div
              class="absolute top-1/2 h-4 w-1 -translate-y-1/2 rounded bg-amber-400"
              :style="{ left: `${axisPosition(scores[dimension.key])}%` }"
            ></div>
          </div>
        </div>
      </div>

      <p class="text-sm text-gray-400 mt-6 italic">
        View detailed statistics to see how strongly each dimension leaned.
      </p>
    </div>
  </div>
</template>
