<script setup lang="ts">
import { nextTick, ref, watch } from 'vue';
import QuestionReview from '../../components/QuestionReview.vue';
import type { QuestionReviewData } from '../../components/question-review-types';
import type { LessonIndex } from '../lessons/lesson-types';
import absentValues from '../../absent.json';

const { absent } = absentValues;

const properties = defineProps<{
  show: boolean;
  sessionId: string;
  hostAddress: string;
}>();

const emit = defineEmits<{
  close: [];
}>();

const reviews = ref<QuestionReviewData[]>([]);
const loading = ref(true);
const error = ref<string>();

const fetchQuestionHistory = async () => {
  error.value = undefined;
  try {
    loading.value = true;
    const questionHistoryUrl = `${properties.hostAddress}/api/question-history?session_id=${properties.sessionId}`;
    const response = await fetch(questionHistoryUrl);
    if (!response.ok) {
      const serverError = `Server error: ${response.status}`;
      throw new Error(serverError);
    }
    const questionHistoryResponse = await response.json();
    reviews.value = questionHistoryResponse?.reviews ?? [];
  } catch {
    error.value = 'Failed to load your answers. Please try again.';
  } finally {
    loading.value = false;
  }
};

// A separate request: the links are extra, so a failure leaves the index empty
// and shows no error.
const lessonIndex = ref<LessonIndex>({});

const fetchLessonIndex = async () => {
  try {
    const lessonIndexUrl = `${properties.hostAddress}/api/lesson-index`;
    const response = await fetch(lessonIndexUrl);
    if (!response.ok) {
      const serverError = `Server error: ${response.status}`;
      throw new Error(serverError);
    }
    lessonIndex.value = await response.json();
  } catch {
    lessonIndex.value = {};
  }
};

watch(() => properties.show, (newValue) => {
  if (!newValue) {return;}
  fetchQuestionHistory();
  fetchLessonIndex();
}, { immediate: true });

// Native <dialog> carries the four things this modal used to lack: a focus
// trap, Escape to dismiss, an inert background and focus restored to the
// trigger. jsdom implements none of the API, so every call is optional and the
// real behaviour is covered in e2e.
const dialog = ref<HTMLDialogElement | null>(absent);

watch(() => properties.show, async (show) => {
  await nextTick();
  const element = dialog.value;
  if (!element) {return;}
  if (show && !element.open) {element.showModal?.();}
  if (!show && element.open) {element.close?.();}
});

// Escape and any other native dismissal route back through the parent's state.
// Guarded on properties.show so closing from the parent does not emit a second time.
const closeFromNative = () => {
  if (properties.show) {emit('close');}
};

// On a <dialog> the backdrop is the element itself, so a click that lands on
// it rather than on the content is a click outside.
const closeFromBackdrop = (event: MouseEvent) => {
  if (event.target === dialog.value) {emit('close');}
};
</script>

<template>
  <dialog
    id="question-history-overlay"
    ref="dialog"
    aria-labelledby="question-history-title"
    class="hidden open:flex fixed inset-0 m-0 w-full h-full max-w-none max-h-none items-center justify-center border-0 bg-transparent p-4 backdrop:bg-black/80"
    @close="closeFromNative"
    @click="closeFromBackdrop"
  >
    <div
      v-if="show"
      id="question-history-modal"
      class="bg-surface rounded-xl p-8 max-w-[800px] w-full max-h-[90vh] overflow-y-auto overscroll-contain relative shadow-[0_4px_20px_rgba(0,0,0,0.5)] text-text-primary [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-black/5 [&::-webkit-scrollbar-track]:rounded [&::-webkit-scrollbar-thumb]:bg-black/20 [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb:hover]:bg-black/30"
      @click.stop
    >
      <button
        id="close-button"
        class="absolute top-4 right-4 bg-black/5 hover:bg-black/10 border-none text-text-primary text-2xl w-10 h-10 rounded-full cursor-pointer transition-colors duration-200"
        aria-label="Close"
        @click="emit('close')"
      >
        <span aria-hidden="true">✕</span>
      </button>

      <h2 id="question-history-title" class="mt-0 mb-6 text-accent text-2xl">📝 Your Answers</h2>

      <div v-if="loading" class="text-center p-8 text-text-secondary">Loading your answers...</div>

      <div v-else-if="error" class="error-banner">
        <span>{{ error }}</span>
        <button
          type="button"
          class="error-dismiss"
          @click="fetchQuestionHistory"
        >
          Retry
        </button>
      </div>

      <div v-else-if="reviews.length > 0" class="flex flex-col gap-2 text-left">
        <QuestionReview
          v-for="(review, index) in reviews"
          :key="index"
          :review="review"
          :lesson-index="lessonIndex"
          :host-address="properties.hostAddress"
          :heading="`Question ${index + 1}`"
          why-after-answers
          collapsible-why
        />
      </div>

      <div v-else class="text-center p-8 text-text-secondary">No answers to review.</div>
    </div>
  </dialog>
</template>