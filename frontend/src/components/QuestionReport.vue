<script setup lang="ts">
import { nextTick, ref } from 'vue';
import { useLearningApi } from '../learning';
import QuestionSetup from './QuestionSetup.vue';

/**
QUIZ-1178, QUIZ-1243. Tells the author what a player thinks of a question.
*/
const { hostAddress, questionerType, questionKey, label = 'Give feedback on this question', setup, questionText } = defineProps<{
  hostAddress: string;
  questionerType: string;
  questionKey: string;
  label?: string;
  // Names the question where it is not on the screen, as in a quiz that moved on.
  setup?: string;
  questionText?: string;
}>();

// True while the player can write, so a quiz does not replace the form.
const emit = defineEmits<{ writing: [isWriting: boolean] }>();

const REASONS = [
  { id: 'question-wording', label: 'The words of the question confuse me' },
  { id: 'answer-wording', label: 'The words of the answers confuse me' },
  { id: 'missing-information', label: 'Information is missing' },
  { id: 'several-correct', label: 'More than one answer seems correct' },
  { id: 'none-correct', label: 'No answer seems correct' },
  { id: 'wrong-answer', label: 'I disagree with the correct answer' },
  { id: 'explanation-unclear', label: 'The explanation is not clear' },
  { id: 'outdated', label: 'The research seems out of date' },
  { id: 'too-easy', label: 'It is too easy to guess' },
  { id: 'clear', label: 'The question was clear' },
  { id: 'other', label: 'Something else' },
];

const api = useLearningApi(hostAddress);
const reason = ref('');
const comment = ref('');
const state = ref<'writing' | 'sending' | 'received' | 'failed'>('writing');
const message = ref<HTMLElement>();

const send = async () => {
  state.value = 'sending';
  try {
    const { status } = await api.post('/api/question-reports', {
      questionerType,
      questionKey,
      reason: reason.value,
      comment: comment.value,
    });
    state.value = status === 200 ? 'received' : 'failed';
  } catch {
    state.value = 'failed';
  }
  if (state.value !== 'received') {return;}
  emit('writing', false);
  // The form and its button are gone, so the focus moves to what replaced them.
  await nextTick();
  message.value?.focus();
};

const onToggle = (event: Event) => emit('writing', (event.target as HTMLDetailsElement).open);
</script>

<template>
  <div class="question-report mt-4 text-left text-(length:--type-sm)">
    <p v-if="state === 'received'" ref="message" tabindex="-1" class="question-report__received outline-none" role="status">Your feedback is saved. Thank you.</p>
    <details v-else @toggle="onToggle">
      <summary class="cursor-pointer text-text-secondary py-3">{{ label }}</summary>
      <form class="mt-2 flex flex-col gap-3 max-w-md" @submit.prevent="send">
        <div v-if="questionText" class="question-report__question text-text-secondary">
          <QuestionSetup v-if="setup" :setup="setup" />
          <p class="font-semibold text-text-primary">{{ questionText }}</p>
        </div>
        <label class="flex flex-col gap-1">
          What do you think of it?
          <select v-model="reason" required class="question-report__reason min-h-11 px-3 rounded-lg border border-border-control bg-surface">
            <option value="" disabled>Choose one</option>
            <option v-for="option in REASONS" :key="option.id" :value="option.id">{{ option.label }}</option>
          </select>
        </label>
        <label class="flex flex-col gap-1">
          Comment (optional)
          <textarea v-model="comment" rows="3" maxlength="1000" class="question-report__comment p-3 rounded-lg border border-border-control bg-surface" />
        </label>
        <p v-if="state === 'failed'" class="text-error-text" role="alert">Your feedback was not saved. Send it again.</p>
        <button type="submit" class="question-report__send self-start min-h-11 px-6 rounded-lg border border-border-control bg-surface font-semibold cursor-pointer hover:bg-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" :disabled="state === 'sending'">
          {{ state === 'sending' ? 'Sending…' : 'Send feedback' }}
        </button>
      </form>
    </details>
  </div>
</template>
