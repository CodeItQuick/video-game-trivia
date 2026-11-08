<script setup lang="ts">
import { computed } from 'vue';
import QuestionEvidence from './QuestionEvidence.vue';
import type { QuestionReviewData } from './question-review-types';
import type { LessonIndex } from '../features/lessons/lesson-types';

const props = withDefaults(defineProps<{
  review: QuestionReviewData;
  // Shown above the question. Omitted in a list, where the position is the heading.
  heading?: string;
  // Put Why below the answers, so the reader sees what they picked first.
  whyAfterAnswers?: boolean;
  // Fold Why away behind a toggle. Useful in a list of ten reviews.
  collapsibleWhy?: boolean;
  lessonIndex?: LessonIndex;
}>(), {
  whyAfterAnswers: false,
  collapsibleWhy: false,
});

// Correctness is read off the review itself, not off a shared "last answer"
// ref, so a list of reviews colours each question by its own outcome.
const isCorrect = computed(() => props.review.userAnswerIndex === props.review.correctAnswerIndex);
const isPartialAnswer = computed(() => !isCorrect.value && (props.review.partialCredit ?? 0) > 0);

const hasWhy = computed(() =>
  Boolean(props.review.explanation) || (props.review.citations ?? []).length > 0
);
</script>

<template>
  <div class="mb-4 p-4 bg-white/5 rounded">
    <h3
      v-if="heading"
      class="text-xl font-bold mb-3"
      :class="{
        'text-sage': isCorrect,
        'text-orange-700': isPartialAnswer,
        'text-red-700': !isCorrect && !isPartialAnswer
      }"
    >
      {{ heading }}{{ isPartialAnswer ? ' - Partial Credit' : '' }}
    </h3>
    <!-- Same order of emphasis as GamePlay: the setup leads, the stem follows. -->
    <p v-if="review.setup" class="mb-2 text-lg font-semibold leading-relaxed">{{ review.setup }}</p>
    <p class="mb-4" :class="review.setup ? 'text-base text-text-secondary' : 'text-lg font-semibold'">{{ review.questionText }}</p>

    <!-- Ordered by CSS so the Why markup exists once, whichever side it sits on -->
    <div class="flex flex-col">
      <div
        v-if="hasWhy"
        :class="whyAfterAnswers
          ? 'order-2 mt-4 pt-4 border-t border-gray-400/40'
          : 'order-1 mb-4 pb-4 border-b border-gray-400/40'"
      >
        <details v-if="collapsibleWhy">
          <summary class="font-bold cursor-pointer select-none">Why</summary>
          <QuestionEvidence :review="review" :lesson-index="lessonIndex" class="mt-2" />
        </details>
        <template v-else>
          <h4 class="font-bold mb-2">Why</h4>
          <QuestionEvidence :review="review" :lesson-index="lessonIndex" />
        </template>
      </div>

      <div class="space-y-2" :class="whyAfterAnswers ? 'order-1' : 'order-2'">
        <div
          v-for="(answer, index) in review.answers"
          :key="index"
          class="p-3 rounded flex items-start gap-2"
          :class="{
            'bg-green-500/20 border-2 border-green-500': index === review.correctAnswerIndex,
            'bg-orange-500/20 border-2 border-orange-500': index === review.userAnswerIndex && index !== review.correctAnswerIndex && isPartialAnswer,
            'bg-red-500/20 border-2 border-red-500': index === review.userAnswerIndex && index !== review.correctAnswerIndex && !isPartialAnswer,
            'bg-white/5': index !== review.correctAnswerIndex && index !== review.userAnswerIndex
          }"
        >
          <span class="font-semibold">{{ ['(a)', '(b)', '(c)', '(d)', '(e)', '(f)'][index] }}</span>
          <span class="flex-1">{{ answer }}</span>
          <span v-if="index === review.correctAnswerIndex" class="text-sage font-bold">
            &#10003; Correct{{ index === review.userAnswerIndex ? ' - Your Answer' : '' }}
          </span>
          <span v-else-if="index === review.userAnswerIndex && isPartialAnswer" class="text-orange-700 font-bold">
            &#8776; Your Answer ({{ Math.round((review.partialCredit ?? 0) * 100) }}%)
          </span>
          <span v-else-if="index === review.userAnswerIndex" class="text-red-700 font-bold">&#10007; Your Answer</span>
        </div>
      </div>
    </div>
  </div>
</template>