<script setup lang="ts">
import { ref, watch } from 'vue';
import QuestionReview from '../../components/QuestionReview.vue';
import type { QuestionReviewData } from '../../components/question-review-types';

const props = defineProps<{
  show: boolean;
  sessionId: string;
  hostAddress: string;
}>();

const emit = defineEmits<{
  close: [];
}>();

const reviews = ref<QuestionReviewData[]>([]);
const loading = ref(true);
const error = ref<string | null>(null);

const fetchQuestionHistory = async () => {
  error.value = null;
  try {
    loading.value = true;
    const response = await fetch(`${props.hostAddress}/api/question-history?session_id=${props.sessionId}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    const questionHistoryResponse = await response.json();
    reviews.value = questionHistoryResponse?.reviews ?? [];
  } catch (e) {
    error.value = 'Failed to load your answers. Please try again.';
  } finally {
    loading.value = false;
  }
};

watch(() => props.show, (newValue) => {
  if (newValue) {
    fetchQuestionHistory();
  }
}, { immediate: true });
</script>

<template>
  <div
    id="question-history-overlay"
    v-if="show"
    class="fixed inset-0 bg-black/80 flex items-center justify-center z-[1000] p-4"
    @click="emit('close')"
  >
    <div
      id="question-history-modal"
      class="bg-[#FFFFFF] rounded-xl p-8 max-w-[800px] w-full max-h-[90vh] overflow-y-auto relative shadow-[0_4px_20px_rgba(0,0,0,0.5)] text-[#1E2328] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-black/5 [&::-webkit-scrollbar-track]:rounded [&::-webkit-scrollbar-thumb]:bg-black/20 [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb:hover]:bg-black/30"
      @click.stop
    >
      <button
        id="close-button"
        class="absolute top-4 right-4 bg-black/5 hover:bg-black/10 border-none text-[#1E2328] text-2xl w-10 h-10 rounded-full cursor-pointer transition-colors duration-200"
        @click="emit('close')"
      >✕</button>

      <h2 class="mt-0 mb-6 text-[#4A7C6B] text-[2rem]">📝 Your Answers</h2>

      <div v-if="loading" class="text-center p-8 text-[#6B7280]">Loading your answers...</div>

      <div v-else-if="error" class="flex items-center justify-between p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded text-red-300">
        <span>{{ error }}</span>
        <button
          type="button"
          class="ml-4 px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded transition-colors text-sm"
          @click="fetchQuestionHistory"
        >
          Retry
        </button>
      </div>

      <div v-else-if="reviews.length" class="flex flex-col gap-2 text-left">
        <QuestionReview
          v-for="(review, index) in reviews"
          :key="index"
          :review="review"
          :heading="`Question ${index + 1}`"
          why-after-answers
          collapsible-why
        />
      </div>

      <div v-else class="text-center p-8 text-[#6B7280]">No answers to review.</div>
    </div>
  </div>
</template>