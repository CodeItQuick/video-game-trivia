<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue';
import type { BossQuestion } from './lesson-types';
import { answerLabel } from './answer-label';
import RoundFade from './RoundFade.vue';
import QuestionSetup from '../../components/QuestionSetup.vue';
import absentValues from '../../absent.json';

const { absent } = absentValues;

// The bank questions of the lesson's claims, one at a time. A right answer
// knocks a segment off the boss bar, a wrong one costs a heart. QUIZ-600.
// QUIZ-1410. `belief` is what the player walked in with. The line above the bar names it, and a clean sweep says that it is gone.
const properties = defineProps<{ questions: BossQuestion[]; belief?: string }>();
// QUIZ-672. The page keeps its Next button secondary until the game shows its finding.
const emit = defineEmits<{ finished: [done: boolean] }>();

const HEARTS = 3;

const fight = useTemplateRef<HTMLElement>('fight');
// QUIZ-701. Each action removes the control it came from, so the focus moves on to the result or the next control.
// QUIZ-711. A new round mounts after the old one fades out, so the focus moves again when it enters.
const focusSelector = ref('');
const refocus = () => {
  const target = fight.value?.querySelector<HTMLElement>(focusSelector.value);
  target?.focus();
};
const focus = (selector: string) => {
  focusSelector.value = selector;
  void nextTick(refocus);
};

const index = ref(0);
const picked = ref<number | null>(absent);
const hits = ref(0);
const hearts = ref(HEARTS);

const question = computed(() => properties.questions[index.value]!);
const defeated = computed(() => hearts.value === 0);
const won = computed(() => !defeated.value && index.value === properties.questions.length);
const fighting = computed(() => !defeated.value && !won.value);
watch(fighting, active => {
  const isDone = !active;
  emit('finished', isDone);
}, { immediate: true });
// Only a clean sweep empties the boss bar, so only a clean sweep defeats the boss.
const bossLeft = computed(() => properties.questions.length - hits.value);
const victoryText = computed(() => (properties.belief ? `“${properties.belief}” is gone.` : 'Boss defeated.'));
const resultText = computed(() => {
  const answer = `The answer is “${question.value?.options[question.value.answer]}”.`;
  return picked.value === question.value?.answer ? `Right. ${answer} The boss takes a hit.` : `Wrong. ${answer} You lose a heart.`;
});
// QUIZ-704. One live region from the first render, so a screen reader hears every result.
const announcement = computed(() => {
  if (picked.value === null) {return '';}
  const outOfHearts = defeated.value ? ' Out of hearts.' : '';
  return `${resultText.value}${outOfHearts}`;
});

const pick = (option: number) => {
  if (picked.value !== null) {return;}
  picked.value = option;
  if (option === question.value.answer) {hits.value++;}
  else {hearts.value--;}
  focus('.boss-next, .boss-lost .boss-retry');
};

const next = () => {
  index.value++;
  picked.value = absent;
  focus('.boss-option, .boss-won');
};

const retry = () => {
  index.value = 0;
  picked.value = absent;
  hits.value = 0;
  hearts.value = HEARTS;
  focus('.boss-option');
};

const optionClass = (option: number) => {
  if (picked.value === null) {return 'border-border-control hover:bg-bg';}
  if (option === question.value.answer) {return 'border-correct text-correct font-semibold';}
  return option === picked.value ? 'border-incorrect text-incorrect' : 'border-border-control';
};
</script>

<template>
  <div ref="fight" class="boss-fight rounded-(--corner-lg) border border-border bg-surface p-4">
    <p class="boss-announcement sr-only" role="status">{{ announcement }}</p>
    <p v-if="belief" class="boss-belief mb-3">The belief to beat: <strong class="font-semibold">“{{ belief }}”</strong></p>
    <div class="flex items-center gap-3 mb-4">
      <!-- QUIZ-703. A label names only an element with a role, and the role hides the glyphs inside it. -->
      <span class="boss-hearts text-text-primary text-lg tracking-widest" role="img" :aria-label="`${hearts} of ${HEARTS} hearts`">
        <span v-for="heart in HEARTS" :key="heart" class="heart-fade" :class="{ 'opacity-25': heart > hearts }">♥</span>
      </span>
      <span class="boss-bar flex-1 flex gap-1" role="img" :aria-label="`Boss hit ${hits} of ${questions.length} times`">
        <span
          v-for="segment in questions.length"
          :key="segment"
          class="boss-segment h-3 flex-1 rounded-sm border border-text-primary"
          :class="segment > hits ? 'bg-text-primary' : 'bg-transparent'"
        />
      </span>
    </div>

    <RoundFade @entered="refocus">
    <div v-if="fighting" :key="index">
      <p class="boss-progress text-sm mb-1 tabular-nums">Round {{ index + 1 }} of {{ questions.length }}</p>
      <QuestionSetup v-if="question.setup" class="boss-setup" :setup="question.setup" />
      <p class="boss-question text-lg font-semibold mb-3">{{ question.question }}</p>
      <button
        v-for="(option, optionIndex) in question.options"
        :key="option"
        type="button"
        class="boss-option press-feedback block w-full text-left px-3 py-2 mb-2 rounded-(--corner-md) border"
        :class="optionClass(optionIndex)"
        @click="pick(optionIndex)"
      >
        {{ option }}
        <span v-if="answerLabel(optionIndex, picked, question.answer)" class="boss-answer-label block text-sm">{{ answerLabel(optionIndex, picked, question.answer) }}</span>
      </button>
      <template v-if="picked !== null">
        <p class="boss-result font-semibold">{{ resultText }}</p>
        <p v-if="picked !== question.answer && question.explanation" class="boss-explanation text-sm mt-1">{{ question.explanation }}</p>
        <button v-if="!defeated" type="button" class="boss-next press-feedback mt-3 px-6 py-2.5 rounded-md text-white bg-accent hover:bg-accent-hover" @click="next">
          {{ index === questions.length - 1 ? 'See the result' : 'Next round' }}
        </button>
      </template>
    </div>

    <div v-else-if="won" key="won" class="boss-won" tabindex="-1">
      <p class="font-semibold text-lg">{{ bossLeft === 0 ? victoryText : 'You survived.' }}</p>
      <p>
        Score: {{ hits }} of {{ questions.length }}, with {{ hearts }} {{ hearts === 1 ? 'heart' : 'hearts' }} left.
        <template v-if="bossLeft > 0">The boss has {{ bossLeft }} {{ bossLeft === 1 ? 'hit' : 'hits' }} left.</template>
      </p>
      <button v-if="bossLeft > 0" type="button" class="boss-retry press-feedback mt-2 px-6 py-2.5 rounded-md border border-border-control" @click="retry">Try again</button>
    </div>

    <div v-else-if="defeated" key="lost" class="boss-lost">
      <p v-if="picked !== null && question.explanation" class="boss-explanation text-sm mb-3">{{ question.explanation }}</p>
      <p class="font-semibold text-lg">Out of hearts.</p>
      <button type="button" class="boss-retry press-feedback px-6 py-2.5 rounded-md border border-border-control" @click="retry">Try again</button>
    </div>
    </RoundFade>
  </div>
</template>
