<script setup lang="ts">
import { computed } from 'vue';
import type { QuestionReviewData, PracticeCitation } from './question-review-types';

const props = defineProps<{
  review: QuestionReviewData;
}>();

const keyCitations = computed(() =>
  (props.review.citations ?? []).filter(citation => citation.role === 'key')
);
const folkloreCitations = computed(() =>
  (props.review.citations ?? []).filter(citation => citation.role === 'distractor')
);

// Green and red already mean correct and incorrect on this screen, so grades
// use a separate range. 'contested' must look hedged: the ledger uses it for
// claims where the evidence genuinely disagrees.
const gradeClass = (grade: PracticeCitation['grade']) => ({
  strong: 'bg-sky-500 bg-opacity-30 text-sky-900',
  moderate: 'bg-indigo-500 bg-opacity-30 text-indigo-900',
  contested: 'bg-amber-500 bg-opacity-30 text-amber-900',
  folklore: 'bg-gray-500 bg-opacity-30 text-gray-900',
  unsupported: 'bg-gray-500 bg-opacity-30 text-gray-900',
  retired: 'bg-gray-500 bg-opacity-30 text-gray-900',
}[grade]);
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

      <div v-if="citation.sources.length" class="mt-2">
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
  </div>
</template>