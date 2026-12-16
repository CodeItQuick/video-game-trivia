<script setup lang="ts">
import { computed } from 'vue';
import type { QuestionReviewData } from './question-review-types';
import { gradeClass } from './grade-class';
import type { LessonIndex } from '../features/lessons/lesson-types';

const properties = defineProps<{
  review: QuestionReviewData;
  lessonIndex?: LessonIndex;
}>();

// One entry per lesson, however many claims of the review it teaches.
const lessons = computed(() => {
  const byId = new Map<string, { id: string; title: string }>();
  const citations = properties.review.citations ?? [];
  for (const citation of citations) {
    const citedLessons = properties.lessonIndex?.[citation.claimId] ?? [];
    for (const lesson of citedLessons) {byId.set(lesson.id, lesson);}
  }
  const uniqueLessons = Array.from(byId, ([, lesson]) => lesson);
  return uniqueLessons;
});

const keyCitations = computed(() => {
  const citations = properties.review.citations ?? [];
  const keyOnes = citations.filter(citation => citation.role === 'key');
  return keyOnes;
});
const folkloreCitations = computed(() => {
  const citations = properties.review.citations ?? [];
  const distractorOnes = citations.filter(citation => citation.role === 'distractor');
  return distractorOnes;
});
</script>

<template>
  <div>
    <p v-if="review.explanation">{{ review.explanation }}</p>

    <div v-for="citation in keyCitations" :key="citation.claimId" class="mt-4">
      <div class="flex items-center gap-2 mb-1">
        <span class="text-sm font-semibold uppercase tracking-wide">Evidence</span>
        <span class="px-2 py-0.5 rounded text-xs font-bold" :class="gradeClass(citation.grade)">
          {{ citation.grade }}
        </span>
      </div>
      <p class="italic">{{ citation.claim }}</p>

      <div v-if="citation.sources.length > 0" class="mt-2">
        <h5 class="text-sm font-semibold mb-1">Sources</h5>
        <ul class="space-y-1">
          <li v-for="source in citation.sources" :key="source.n" class="text-sm">
            <a
              :href="source.url"
              class="underline hover:no-underline"
              target="_blank"
              rel="noopener noreferrer"
            >{{ source.title }}</a>
            <span v-if="source.authors">
              ({{ source.authors }}<template v-if="source.year">, {{ source.year }}</template>)
            </span>
          </li>
        </ul>
      </div>
    </div>

    <div v-for="citation in folkloreCitations" :key="citation.claimId" class="mt-4">
      <div class="flex items-center gap-2 mb-1">
        <span class="text-sm font-semibold uppercase tracking-wide">Common belief, not supported</span>
        <span class="px-2 py-0.5 rounded text-xs font-bold" :class="gradeClass(citation.grade)">
          {{ citation.grade }}
        </span>
      </div>
      <p class="italic">{{ citation.claim }}</p>
    </div>

    <div v-if="lessons.length > 0" class="mt-4">
      <h5 class="text-sm font-semibold mb-1">Learn more</h5>
      <ul class="space-y-1">
        <li v-for="lesson in lessons" :key="lesson.id" class="text-sm">
          <a
            :href="`?lesson=${lesson.id}`"
            class="underline hover:no-underline"
            target="_blank"
            rel="noopener"
          >{{ lesson.title }}</a>
        </li>
      </ul>
    </div>
  </div>
</template>