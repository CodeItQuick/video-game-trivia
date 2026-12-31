<script setup lang="ts">
import { ref } from 'vue';
import AppButton from '../../components/AppButton.vue';
import { forgetSteps } from '../lessons/lesson-steps';
import { useLearningApi } from '../../learning';
import type { LearningSettings } from './learning-types';
import absentValues from '../../absent.json';

const { absent } = absentValues;

/**
The choices of a player: the daily target, the length of a session, the
review suggestions, the path, and a reset. QUIZ-1185, QUIZ-1191, QUIZ-1193.
*/
const properties = defineProps<{ hostAddress: string; settings: LearningSettings }>();
const emit = defineEmits<{ save: [changes: Partial<LearningSettings>]; reset: [] }>();

const MAX_TARGET = 200;
const api = useLearningApi(properties.hostAddress);
const targetError = ref(false);
const isResetting = ref(false);
const resetError = ref(false);

const saveTarget = (event: Event) => {
  const { value } = event.target as HTMLInputElement;
  const target = value === '' ? absent : Number(value);
  targetError.value = target !== absent && !(Number.isSafeInteger(target) && target >= 1 && target <= MAX_TARGET);
  if (!targetError.value) {emit('save', { dailyTarget: target });}
};
const valueOf = (event: Event) => (event.target as HTMLSelectElement).value;

const reset = async () => {
  const isConfirmed = globalThis.confirm('Reset your progress? This deletes your answers, mistakes, reviews, lessons, quiz scores and ratings for every role. It cannot be undone. Your account and your subscription stay.');
  if (!isConfirmed) {return;}
  isResetting.value = true;
  resetError.value = false;
  try {
    const { status } = await api.post('/api/progress/reset', { confirm: true });
    if (status !== 200) {throw new Error(`Server error: ${status}`);}
    forgetSteps();
    emit('reset');
  } catch {
    resetError.value = true;
  } finally {
    isResetting.value = false;
  }
};
</script>

<template>
  <details class="study-settings text-(length:--type-sm)">
    <summary class="cursor-pointer font-semibold py-2">Study settings</summary>
    <div class="mt-2 flex flex-col gap-4">
      <fieldset class="grid gap-4 sm:grid-cols-2">
        <legend class="sr-only">Study settings</legend>
        <label class="flex flex-col gap-1">
          Reviews a day (leave empty for no target)
          <input
            id="daily-target" type="number" inputmode="numeric" min="1" :max="MAX_TARGET" :value="settings.dailyTarget ?? ''"
            :aria-invalid="targetError" aria-describedby="daily-target-error"
            class="min-h-11 px-3 rounded-lg border border-border-control bg-surface" @change="saveTarget"
          >
          <span id="daily-target-error" class="text-error-text" role="alert">{{ targetError ? `Give a whole number from 1 to ${MAX_TARGET}.` : '' }}</span>
        </label>
        <label class="flex flex-col gap-1">
          Questions in a session
          <select id="session-length" :value="settings.sessionLength" class="min-h-11 px-3 rounded-lg border border-border-control bg-surface" @change="emit('save', { sessionLength: Number(valueOf($event)) })">
            <option v-for="length in [5, 10, 20]" :key="length" :value="length">{{ length }}</option>
          </select>
        </label>
        <label class="flex flex-col gap-1">
          Path
          <select id="study-path" :value="settings.path" class="min-h-11 px-3 rounded-lg border border-border-control bg-surface" @change="emit('save', { path: valueOf($event) as LearningSettings['path'] })">
            <option value="recommended">The recommended order</option>
            <option value="personal">Weak topics first</option>
          </select>
        </label>
        <label class="flex items-center gap-2 min-h-11">
          <input id="reviews-off" type="checkbox" :checked="settings.reviewsOff" class="size-5 accent-accent" @change="emit('save', { reviewsOff: ($event.target as HTMLInputElement).checked })">
          Do not suggest reviews
        </label>
      </fieldset>
      <div class="pt-3 border-t border-border">
        <p class="mb-2 text-text-secondary">A reset deletes your answers, mistakes, reviews, lessons, quiz scores and ratings. It cannot be undone. Your account and your subscription stay.</p>
        <AppButton id="reset-progress" variant="secondary" :disabled="isResetting" @click="reset">{{ isResetting ? 'Resetting…' : 'Reset my progress' }}</AppButton>
        <p v-if="resetError" class="mt-2 text-error-text" role="alert">The reset did not finish. Some of your progress can be left. Try again.</p>
      </div>
    </div>
  </details>
</template>
