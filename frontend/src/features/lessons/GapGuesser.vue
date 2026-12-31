<script setup lang="ts">
import { computed, nextTick, ref, shallowRef, useId, useTemplateRef, watch } from 'vue';
import type { GapGuesser } from './lesson-types';
import RoundFade from './RoundFade.vue';

// QUIZ-728. A round whose claim a later finding page states keeps its answer for that page.
const properties = defineProps<{ guesser: GapGuesser; deferredClaimIds?: string[] }>();
// QUIZ-672. The page keeps its Next button secondary until the game shows its finding.
const emit = defineEmits<{ finished: [done: boolean]; guessed: [claimId: string, guess: number] }>();

// 100 inside the answer, and 0 a quarter of the slider range away, so a small range scores as hard as a large one.
// On a range of 0 to 100 that is 4 points for each unit. QUIZ-604.
const ZERO_SCORE_SHARE_OF_RANGE = 0.25;

const slider = useTemplateRef<HTMLInputElement>('slider');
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

// QUIZ-702. The slider says its unit and is described by its question.
const questionId = useId();

const roundIndex = ref(0);
const round = computed(() => properties.guesser.rounds[roundIndex.value]!);
const middleGuess = () => {
  const middle = (round.value.min + round.value.max) / 2;
  const roundedMiddle = Math.round(middle);
  return roundedMiddle;
};
const firstGuess = middleGuess();
const guess = ref(firstGuess);
const locked = ref(false);
const total = ref(0);
const finished = ref(false);
watch(finished, done => {
  emit('finished', done);
}, { immediate: true });

// The slider moves in steps as fine as the answer, so a decimal answer can be hit. A score is a whole number.
const decimals = (value: number) => {
  const text = String(value);
  const parts = text.split('.', 2);
  const fraction = parts[1] ?? '';
  return fraction.length;
};
const step = computed(() => {
  const lowDecimals = decimals(round.value.low);
  const highDecimals = decimals(round.value.high);
  const finestDecimals = Math.max(lowDecimals, highDecimals);
  return 10 ** -finestDecimals;
});
// QUIZ-695. The body font as used here has no tabular figures, so the guess gets a box as wide as its longest value.
// A ch is the width of 0, the widest digit.
const guessWidth = computed(() => {
  const minText = String(round.value.min);
  const maxText = String(round.value.max);
  const widestDigits = Math.max(minText.length, maxText.length);
  const decimalWidth = step.value < 1 ? -Math.log10(step.value) + 1 : 0;
  return `${widestDigits + decimalWidth}ch`;
});
const distance = computed(() => {
  const belowAnswer = round.value.low - guess.value;
  const aboveAnswer = guess.value - round.value.high;
  const outsideAnswer = Math.max(belowAnswer, aboveAnswer, 0);
  return outsideAnswer;
});
const pointsLostPerUnit = computed(() => 100 / ((round.value.max - round.value.min) * ZERO_SCORE_SHARE_OF_RANGE));
const score = computed(() => {
  const unroundedScore = 100 - distance.value * pointsLostPerUnit.value;
  const roundedScore = Math.round(unroundedScore);
  const shownScore = Math.max(roundedScore, 0);
  return shownScore;
});
const answer = computed(() => {
  const { low, high } = round.value;
  if (low === high) {
    const singleAnswer = String(low);
    return singleAnswer;
  }
  return `${low} to ${high}`;
});
const lastRound = computed(() => roundIndex.value === properties.guesser.rounds.length - 1);
const deferred = computed(() => {
  const deferredClaimIds = properties.deferredClaimIds ?? [];
  const isDeferred = deferredClaimIds.includes(round.value.claimId);
  return isDeferred;
});
const allDeferred = computed(() => {
  const deferredClaimIds = properties.deferredClaimIds ?? [];
  const isEveryDeferred = properties.guesser.rounds.every(each => {
    const isDeferred = deferredClaimIds.includes(each.claimId);
    return isDeferred;
  });
  return isEveryDeferred;
});
const resultText = computed(() => (deferred.value
  ? `Locked in: ${guess.value}${round.value.unit}. The answer comes on the page that covers it.`
  : `Answer: ${answer.value}${round.value.unit}. Score: ${score.value} of 100.`));
// QUIZ-704. One live region from the first render, so a screen reader hears every result.
const announcement = computed(() => (locked.value ? resultText.value : ''));

const lock = () => {
  locked.value = true;
  if (deferred.value) {emit('guessed', round.value.claimId, guess.value);}
  else {total.value += score.value;}
  focus(() => nextButton.value);
};

const next = () => {
  if (lastRound.value) {
    finished.value = true;
    focus(() => finalResult.value);
    return;
  }
  roundIndex.value++;
  guess.value = middleGuess();
  locked.value = false;
  focus(() => slider.value);
};

// QUIZ-728. With every answer kept for later, the reader can go back and guess again. A new guess replaces the old one.
const guessAgain = () => {
  roundIndex.value = 0;
  guess.value = middleGuess();
  locked.value = false;
  finished.value = false;
  focus(() => slider.value);
};
</script>

<template>
  <section class="gap-guesser mb-6 rounded-(--corner-lg) border border-border bg-surface p-4">
    <h2 class="text-xl font-semibold mb-2">{{ guesser.heading }}</h2>
    <p class="gap-announcement sr-only" role="status">{{ announcement }}</p>
    <div class="flex justify-between text-sm mb-3 tabular-nums">
      <span v-if="!finished" class="gap-round">Round {{ roundIndex + 1 }} of {{ guesser.rounds.length }}</span>
      <span v-else>Done</span>
      <span v-if="!allDeferred" class="gap-total">Score: {{ total }} of {{ guesser.rounds.length * 100 }}</span>
    </div>

    <RoundFade @entered="refocus">
    <div v-if="!finished" :key="roundIndex">
      <p :id="questionId" class="gap-question font-semibold mb-3">{{ round.question }}</p>
      <label class="block mb-3">
        <span class="gap-guess text-3xl font-bold text-primary tabular-nums"><span class="inline-block text-right" :style="{ minWidth: guessWidth }">{{ guess }}</span>{{ round.unit }}</span>
        <input
          ref="slider"
          v-model.number="guess"
          type="range"
          class="gap-slider block w-full mt-2 accent-accent"
          :min="round.min"
          :max="round.max"
          :step="step"
          :disabled="locked"
          aria-label="Your guess"
          :aria-valuetext="`${guess}${round.unit}`"
          :aria-describedby="questionId"
        >
      </label>
      <button
        v-if="!locked"
        type="button"
        class="gap-lock press-feedback px-6 py-2.5 rounded-md text-white bg-accent hover:bg-accent-hover"
        @click="lock"
      >
        Lock it in
      </button>
      <div v-else>
        <p v-if="deferred" class="gap-answer font-semibold mb-3">{{ resultText }}</p>
        <template v-else>
          <p class="gap-answer font-semibold" :class="distance === 0 ? 'text-correct' : 'text-incorrect'">{{ resultText }}</p>
          <p class="gap-reveal text-sm mb-3">{{ round.reveal }}</p>
        </template>
        <button ref="nextButton" type="button" class="gap-next press-feedback px-6 py-2.5 rounded-md text-white bg-accent hover:bg-accent-hover" @click="next">
          {{ lastRound ? 'See the result' : 'Next round' }}
        </button>
      </div>
    </div>

    <div v-else-if="allDeferred" key="final-deferred">
      <p ref="finalResult" class="gap-final font-semibold mb-3" tabindex="-1">Your guesses are locked in. Each answer comes on the page that covers it.</p>
      <button type="button" class="gap-again press-feedback px-6 py-2.5 rounded-md border border-border-control hover:bg-bg" @click="guessAgain">Guess again</button>
    </div>
    <p v-else key="final" ref="finalResult" class="gap-final font-semibold" tabindex="-1">
      Score: {{ total }} of {{ guesser.rounds.length * 100 }}.
    </p>
    </RoundFade>
  </section>
</template>
