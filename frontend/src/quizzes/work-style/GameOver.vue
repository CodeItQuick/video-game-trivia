<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { toFactorScores, describeFactorBand, type FactorScore } from './work-style-factors';

const properties = defineProps<{
  sessionId: string;
  hostAddress: string;
}>();

const factors = ref<FactorScore[]>([]);
const topFactor = ref<string>('');
const error = ref<string | undefined>();

const hasProfile = computed(() => factors.value.length > 0);

const barClass = (score: number): string => {
  if (score >= 75) {return 'bg-accent';}
  if (score >= 55) {return 'bg-grade-strong';}
  if (score >= 45) {return 'bg-amber';}
  return 'bg-rose-text';
};

const fetchProfile = async () => {
  error.value = undefined;
  try {
    const statisticsUrl = `${properties.hostAddress}/api/statistics?session_id=${properties.sessionId}`;
    const response = await fetch(statisticsUrl);
    if (!response.ok) {
      const serverErrorMessage = `Server error: ${response.status}`;
      throw new Error(serverErrorMessage);
    }
    const stats = await response.json();
    factors.value = toFactorScores(stats.personalityScores);
    topFactor.value = stats.personalityType ?? '';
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
      class="error-banner mb-4"
    >
      <span>{{ error }}</span>
      <button
        type="button"
        class="error-dismiss"
        @click="fetchProfile"
      >
        Retry
      </button>
    </div>

    <div
      v-else
      class="my-8 p-8 bg-surface rounded-xl border border-border"
    >
      <p class="text-base text-text-secondary mb-2">Your strongest factor:</p>
      <p class="text-4xl font-bold my-4 text-accent">{{ topFactor || '...' }}</p>

      <div v-if="hasProfile" class="mt-8 space-y-4 text-left">
        <div v-for="factor in factors" :key="factor.slug">
          <div class="flex justify-between items-baseline mb-1">
            <span class="text-sm text-text-secondary">{{ factor.label }}</span>
            <span class="text-sm text-text-secondary">{{ factor.score }} — {{ describeFactorBand(factor.score) }}</span>
          </div>
          <div class="w-full h-2 bg-border rounded">
            <div
              class="h-2 rounded transition-all"
              :class="barClass(factor.score)"
              :style="{ width: `${factor.score}%` }"
            />
          </div>
        </div>
      </div>

      <p class="text-sm text-text-secondary mt-8 italic">
        Each factor is based on 11 questions. Everyone answers the same survey, so these scores are
        comparable between sittings.
      </p>
    </div>
  </div>
</template>