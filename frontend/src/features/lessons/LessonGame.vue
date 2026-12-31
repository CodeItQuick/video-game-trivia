<script setup lang="ts">
import { computed, nextTick, ref, shallowRef, useTemplateRef, watch } from 'vue';
import type { Game } from './lesson-types';
import { answerLabel } from './answer-label';
import RoundFade from './RoundFade.vue';
import absentValues from '../../absent.json';

const { absent } = absentValues;

const properties = defineProps<{ game: Game }>();
// QUIZ-672. The page keeps its Next button secondary until the game shows its finding.
const emit = defineEmits<{ finished: [done: boolean] }>();

const roundIndex = ref(0);
const picked = ref<number | null>(absent);
const score = ref(0);
const finished = ref(false);
watch(finished, done => {
  emit('finished', done);
}, { immediate: true });

const optionButtons = useTemplateRef<HTMLButtonElement[]>('optionButtons');
const nextButton = useTemplateRef<HTMLButtonElement>('nextButton');
const finalResult = useTemplateRef<HTMLElement>('finalResult');
// QUIZ-701. Each action removes the control it came from, so the focus moves on to the result or the next control.
// QUIZ-711. A new round mounts after the old one fades out, so the focus moves again when it enters.
type FocusTarget = () => HTMLElement | null | undefined;
const focusTarget = shallowRef<FocusTarget>();
const refocus = () => {
  const target = focusTarget.value?.();
  target?.focus();
};
const focus = (target: FocusTarget) => {
  focusTarget.value = target;
  void nextTick(refocus);
};

const round = computed(() => properties.game.rounds[roundIndex.value]!);
const winner = computed(() => (round.value.options[0].value > round.value.options[1].value ? 0 : 1));
const gap = computed(() => {
  const difference = round.value.options[0].value - round.value.options[1].value;
  const absoluteGap = Math.abs(difference);
  return absoluteGap;
});
const lastRound = computed(() => roundIndex.value === properties.game.rounds.length - 1);
const resultText = computed(() =>
  `${picked.value === winner.value ? 'Right.' : 'Wrong.'} The answer is “${round.value.options[winner.value].text}”. Gap: ${gap.value} points.`);
// QUIZ-704. One live region from the first render, so a screen reader hears every result.
const announcement = computed(() => (picked.value === null ? '' : resultText.value));

const pick = (option: number) => {
  if (picked.value !== null) {return;}
  picked.value = option;
  if (option === winner.value) {score.value++;}
  focus(() => nextButton.value);
};

const next = () => {
  if (lastRound.value) {
    finished.value = true;
    focus(() => finalResult.value);
    return;
  }
  roundIndex.value++;
  picked.value = absent;
  focus(() => optionButtons.value?.[0]);
};

const optionClass = (option: number) => {
  if (picked.value === null) {return 'border-border-control hover:bg-bg';}
  if (option === winner.value) {return 'border-correct text-correct font-semibold';}
  return option === picked.value ? 'border-incorrect text-incorrect' : 'border-border-control';
};
</script>

<template>
  <section class="lesson-game mb-6 rounded-(--corner-lg) border border-border bg-surface p-4">
    <h2 class="text-xl font-semibold mb-2">{{ game.heading }}</h2>
    <p class="game-announcement sr-only" role="status">{{ announcement }}</p>
    <div class="flex justify-between text-sm mb-3 tabular-nums">
      <span v-if="!finished" class="game-round">Round {{ roundIndex + 1 }} of {{ game.rounds.length }}</span>
      <span v-else>Done</span>
      <span class="game-score">Score: {{ score }} of {{ game.rounds.length }}</span>
    </div>

    <RoundFade @entered="refocus">
    <div v-if="!finished" :key="roundIndex">
      <p class="game-task text-sm mb-1">Task: {{ round.task }}</p>
      <p class="font-semibold mb-3">{{ game.question }}</p>
      <button
        v-for="(option, index) in round.options"
        ref="optionButtons"
        :key="option.text"
        type="button"
        class="game-option press-feedback block w-full text-left px-3 py-2 mb-2 rounded-(--corner-md) border"
        :class="optionClass(index)"
        @click="pick(index)"
      >
        {{ option.text }}
        <span v-if="picked !== null" class="game-value">({{ option.value }}{{ game.unit }})</span>
        <span v-if="answerLabel(index, picked, winner)" class="game-answer-label block text-sm">{{ answerLabel(index, picked, winner) }}</span>
      </button>
      <p v-if="picked !== null" class="game-result mb-3">{{ resultText }}</p>
      <button v-if="picked !== null" ref="nextButton" type="button" class="game-next press-feedback px-6 py-2.5 rounded-md text-white bg-accent hover:bg-accent-hover" @click="next">
        {{ lastRound ? 'See the result' : 'Next round' }}
      </button>
    </div>

    <div v-else key="final">
      <p ref="finalResult" class="game-final font-semibold mb-2" tabindex="-1">Score: {{ score }} of {{ game.rounds.length }}.</p>
      <p class="game-finding">{{ game.finding }}</p>
    </div>
    </RoundFade>

    <p v-if="game.illustrative" class="game-illustrative text-sm italic mt-3">Illustrative values, not study data.</p>
  </section>
</template>
