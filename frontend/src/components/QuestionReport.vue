<script setup lang="ts">
import { ref } from 'vue';
import { useLearningApi } from '../learning';

/**
QUIZ-1178. Tells the author that a question is wrong or unclear.
*/
const properties = defineProps<{ hostAddress: string; questionerType: string; questionKey: string }>();

const REASONS = [
  { id: 'wrong-answer', label: 'The correct answer is wrong' },
  { id: 'unclear', label: 'The question is unclear' },
  { id: 'outdated', label: 'It is out of date' },
  { id: 'other', label: 'Something else' },
];

const api = useLearningApi(properties.hostAddress);
const reason = ref('wrong-answer');
const comment = ref('');
const state = ref<'writing' | 'sending' | 'received' | 'failed'>('writing');

const send = async () => {
  state.value = 'sending';
  try {
    const { status } = await api.post('/api/question-reports', {
      questionerType: properties.questionerType,
      questionKey: properties.questionKey,
      reason: reason.value,
      comment: comment.value,
    });
    state.value = status === 200 ? 'received' : 'failed';
  } catch {
    state.value = 'failed';
  }
};
</script>

<template>
  <div class="question-report mt-4 text-left text-(length:--type-sm)">
    <p v-if="state === 'received'" class="question-report__received" role="status">Report received. Thank you.</p>
    <details v-else>
      <summary class="cursor-pointer text-text-secondary py-2">Report this question</summary>
      <form class="mt-2 flex flex-col gap-3 max-w-md" @submit.prevent="send">
        <label class="flex flex-col gap-1">
          What is wrong?
          <select v-model="reason" class="question-report__reason min-h-11 px-3 rounded-lg border border-border-control bg-surface">
            <option v-for="option in REASONS" :key="option.id" :value="option.id">{{ option.label }}</option>
          </select>
        </label>
        <label class="flex flex-col gap-1">
          Comment (optional)
          <textarea v-model="comment" rows="3" maxlength="1000" class="question-report__comment p-3 rounded-lg border border-border-control bg-surface" />
        </label>
        <p v-if="state === 'failed'" class="text-error-text" role="alert">The report was not sent. Try again.</p>
        <button type="submit" class="question-report__send self-start min-h-11 px-6 rounded-lg border border-border-control bg-surface font-semibold cursor-pointer hover:bg-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage" :disabled="state === 'sending'">
          {{ state === 'sending' ? 'Sending…' : 'Send report' }}
        </button>
      </form>
    </details>
  </div>
</template>
