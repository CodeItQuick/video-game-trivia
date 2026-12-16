<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { Detective } from './lesson-types';
import { answerLabel } from './answer-label';
import absentValues from '../../absent.json';

const { absent } = absentValues;

const properties = defineProps<{ detective: Detective }>();
// QUIZ-672. The page keeps its Next button secondary until the game shows its finding.
const emit = defineEmits<{ finished: [done: boolean] }>();

const opened = ref<number[]>([]);
const accused = ref<number | null>(absent);
watch(accused, suspect => {
  const isAccused = suspect !== null;
  emit('finished', isAccused);
}, { immediate: true });

const solved = computed(() => accused.value === properties.detective.culprit);
// QUIZ-704. One live region from the first render, so a screen reader hears every result.
const resultText = computed(() =>
  `${solved.value ? 'Right.' : 'Wrong.'} The culprit is “${properties.detective.suspects[properties.detective.culprit]}”.`);
const announcement = computed(() => (accused.value === null ? '' : `${resultText.value} ${properties.detective.solution}`));

const open = (clue: number) => {
  if (!opened.value.includes(clue)) {opened.value.push(clue);}
};

const accuse = (suspect: number) => {
  if (accused.value === null) {accused.value = suspect;}
};

const suspectClass = (suspect: number) => {
  if (accused.value === null) {return 'border-border-control hover:bg-bg';}
  if (suspect === properties.detective.culprit) {return 'border-correct text-correct font-semibold';}
  return suspect === accused.value ? 'border-incorrect text-incorrect' : 'border-border-control';
};
</script>

<template>
  <section class="detective-case mb-6 rounded-(--corner-lg) border border-border bg-surface p-4">
    <h2 class="text-xl font-semibold mb-2">{{ detective.heading }}</h2>
    <p class="detective-announcement sr-only" role="status">{{ announcement }}</p>
    <p class="detective-brief mb-4">{{ detective.case }}</p>

    <p class="text-sm font-semibold uppercase tracking-wide mb-2">Clues</p>
    <div class="detective-clues grid gap-2 sm:grid-cols-2 items-start mb-4">
      <button
        v-for="(clue, index) in detective.clues"
        :key="clue.label"
        type="button"
        class="detective-clue press-feedback text-left rounded-(--corner-md) border border-border-control p-3 hover:bg-bg"
        :aria-expanded="opened.includes(index)"
        @click="open(index)"
      >
        <span class="block font-semibold">{{ clue.label }}</span>
        <span v-if="opened.includes(index)" class="detective-clue-text block text-sm mt-1">{{ clue.text }}</span>
        <span v-else class="block text-sm italic">Show the clue</span>
      </button>
    </div>

    <p class="text-sm font-semibold uppercase tracking-wide mb-2">Who did it?</p>
    <button
      v-for="(suspect, index) in detective.suspects"
      :key="suspect"
      type="button"
      class="detective-suspect press-feedback block w-full text-left px-3 py-2 mb-2 rounded-(--corner-md) border"
      :class="suspectClass(index)"
      @click="accuse(index)"
    >
      {{ suspect }}
      <span v-if="answerLabel(index, accused, detective.culprit)" class="detective-answer-label block text-sm">{{ answerLabel(index, accused, detective.culprit) }}</span>
    </button>

    <div v-if="accused !== null" class="detective-verdict mt-3">
      <p class="font-semibold">{{ resultText }}</p>
      <p class="detective-solution">{{ detective.solution }}</p>
      <p class="detective-clue-count text-sm mt-1">You opened {{ opened.length }} of {{ detective.clues.length }} clues.</p>
    </div>

    <p v-if="detective.illustrative" class="text-sm italic mt-3">An invented case. The clues with a study are real findings.</p>
  </section>
</template>
