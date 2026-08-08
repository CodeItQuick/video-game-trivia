<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { toFactorScores, describeFactorBand, type FactorScore } from './work-style-factors';

const props = defineProps<{
  sessionId: string;
  hostAddress: string;
}>();

const factors = ref<FactorScore[]>([]);
const topFactor = ref<string>('');
const error = ref<string | null>(null);

const hasProfile = computed(() => factors.value.length > 0);

const barClass = (score: number): string => {
  if (score >= 75) return 'bg-[#68d391]';
  if (score >= 55) return 'bg-[#63b3ed]';
  if (score >= 45) return 'bg-[#f6ad55]';
  return 'bg-[#fc8181]';
};

const fetchProfile = async () => {
  error.value = null;
  try {
    const response = await fetch(`${props.hostAddress}/api/statistics?session_id=${props.sessionId}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    const stats = await response.json();
    factors.value = toFactorScores(stats.workStyleProfile);
    topFactor.value = stats.workStyleTopFactor ?? '';
  } catch {
    error.value = 'Failed to load your work style profile. Please try again.';
  }
};

onMounted(fetchProfile);
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the Work Style Survey — 99 questions across nine factors.</p>

    <div
      v-if="error"
      class="flex items-center justify-between p-4 mb-4 bg-red-500 bg-opacity-20 border border-red-500 rounded text-red-300"
    >
      <span>{{ error }}</span>
      <button
        type="button"
        class="ml-4 px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded transition-colors text-sm"
        @click="fetchProfile"
      >
        Retry
      </button>
    </div>

    <div
      v-else
      class="my-8 p-8 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-lg border-2 border-teal-500/30"
    >
      <p class="text-base text-gray-400 mb-2">Your strongest factor:</p>
      <p class="text-4xl font-bold my-4 text-teal-300">{{ topFactor || '...' }}</p>

      <div v-if="hasProfile" class="mt-8 space-y-4 text-left">
        <div v-for="factor in factors" :key="factor.slug">
          <div class="flex justify-between items-baseline mb-1">
            <span class="text-sm text-gray-300">{{ factor.label }}</span>
            <span class="text-sm text-gray-400">{{ factor.score }} — {{ describeFactorBand(factor.score) }}</span>
          </div>
          <div class="w-full h-2 bg-gray-700 rounded">
            <div
              class="h-2 rounded transition-all"
              :class="barClass(factor.score)"
              :style="{ width: `${factor.score}%` }"
            />
          </div>
        </div>
      </div>

      <p class="text-sm text-gray-400 mt-8 italic">
        Each factor is based on 11 questions. Everyone answers the same survey, so these scores are
        comparable between sittings.
      </p>
    </div>
  </div>
</template>