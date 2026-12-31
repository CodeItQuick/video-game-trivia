<script setup lang="ts">
import { computed, ref, useId } from 'vue';
import AppButton from '../../components/AppButton.vue';
import { MINUTES_PER_QUESTION, countOf, practiceHref, startPractice, useLearningApi, type PracticeMode, type PracticeScope } from '../../learning';

/**
Choose a length, see the time it takes, and start. QUIZ-1173, QUIZ-1181.
*/
const properties = defineProps<{
  hostAddress: string;
  mode: PracticeMode;
  /**
  How many questions the scope can fill.
  */
  available: number;
  scope?: PracticeScope;
  /**
  The length that the player saved. QUIZ-1185.
  */
  savedLength?: number;
  track?: string;
  /**
  True beside an unfinished session, whose button takes the accent.
  */
  isSecondary?: boolean;
}>();

const SIZES = [5, 10, 20, 'all'] as const;

const api = useLearningApi(properties.hostAddress);
const groupName = useId();
const size = ref<(typeof SIZES)[number]>(SIZES.find(option => option === properties.savedLength) ?? 10);
const isStarting = ref(false);
const error = ref<string>();

const count = computed(() => (size.value === 'all' ? properties.available : Math.min(size.value, properties.available)));

const start = async () => {
  isStarting.value = true;
  error.value = undefined;
  const started = await startPractice(api, { mode: properties.mode, size: size.value, scope: properties.scope });
  isStarting.value = false;
  error.value = started.error;
  if (started.id) {globalThis.location.assign(practiceHref(started.id, properties.track));}
};
</script>

<template>
  <div class="practice-start">
    <fieldset class="mb-3">
      <legend class="mb-2 text-(length:--type-sm) font-semibold">How many questions?</legend>
      <div class="flex flex-wrap gap-2">
        <label
          v-for="option in SIZES"
          :key="option"
          class="practice-start__size inline-flex items-center gap-2 min-h-11 px-4 rounded-lg border border-border-control bg-surface cursor-pointer has-checked:border-accent has-checked:ring-1 has-checked:ring-accent"
        >
          <input v-model="size" type="radio" :name="groupName" :value="option" class="accent-accent">
          {{ option === 'all' ? `All ${available}` : option }}
        </label>
      </div>
    </fieldset>
    <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
      <AppButton class="practice-start__go" :variant="isSecondary ? 'secondary' : 'primary'" :disabled="isStarting" @click="start">
        {{ isStarting ? 'Starting…' : `Start ${countOf(count, 'question')}` }}
      </AppButton>
      <span class="practice-start__estimate text-(length:--type-sm) text-text-secondary">About {{ countOf(count * MINUTES_PER_QUESTION, 'minute') }}, an estimate</span>
    </div>
    <p v-if="error" class="practice-start__error mt-2 text-error-text text-(length:--type-sm)" role="alert">{{ error }}</p>
  </div>
</template>
