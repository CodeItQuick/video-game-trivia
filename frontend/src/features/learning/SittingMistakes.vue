<script setup lang="ts">
import { onMounted, ref } from 'vue';
import AppButton from '../../components/AppButton.vue';
import QuestionReview from '../../components/QuestionReview.vue';
import { useLessonIndex } from './lesson-index';
import { countOf, isOpenStatus, startPractice, useLearningApi, type MistakesResponse } from '../../learning';

/**
QUIZ-1174. The wrong answers of the quiz on screen, and a practice of them.
*/
const properties = defineProps<{ hostAddress: string; sitting: string; isPerfect: boolean }>();
const emit = defineEmits<{ practice: [sessionId: string] }>();

const api = useLearningApi(properties.hostAddress);
const lessonIndex = useLessonIndex(properties.hostAddress);
const found = ref<MistakesResponse>();
const error = ref<string>();
const isStarting = ref(false);

// What "Try again" repeats: the load or the start, whichever failed.
const failed = ref<() => Promise<void>>();

const load = async () => {
  error.value = undefined;
  try {
    found.value = await api.get<MistakesResponse>('/api/mistakes', { sitting: properties.sitting });
  } catch {
    error.value = 'Your wrong answers did not load.';
    failed.value = load;
  }
};

const start = async () => {
  isStarting.value = true;
  error.value = undefined;
  const started = await startPractice(api, { mode: 'practice', size: 'all', scope: { sitting: properties.sitting } });
  isStarting.value = false;
  if (started.error) {
    error.value = started.error;
    failed.value = start;
  }
  if (started.id) {emit('practice', started.id);}
};

onMounted(() => {
  if (!properties.isPerfect) {void load();}
});
</script>

<template>
  <section class="sitting-mistakes mt-10 max-w-2xl mx-auto text-left">
    <p v-if="isPerfect" class="sitting-mistakes__perfect text-center font-semibold text-correct">Every answer is right. There is nothing to practice.</p>

    <template v-else>
      <div v-if="error" class="error-banner mb-4" role="alert">
        <span>{{ error }}</span>
        <button type="button" class="error-dismiss" @click="failed?.()">Try again</button>
      </div>
      <template v-if="found?.mistakes.length">
        <h2 class="font-heading text-(length:--type-lg) font-bold mb-3">What you got wrong</h2>
        <AppButton v-if="found.practicable > 0" class="sitting-mistakes__practice mb-4" variant="secondary" :disabled="isStarting" @click="start">
          {{ isStarting ? 'Starting…' : `Practice ${countOf(found.practicable, 'wrong answer')}` }}
        </AppButton>
        <p v-else-if="found.mistakes.every(mistake => !isOpenStatus(mistake.status))" class="sitting-mistakes__corrected mb-4 font-semibold text-correct">You corrected every one of them.</p>
        <QuestionReview v-for="mistake in found.mistakes" :key="mistake.questionKey" :review="mistake.review" :lesson-index="lessonIndex" :host-address="hostAddress" why-after-answers collapsible-why />
      </template>
    </template>
  </section>
</template>
