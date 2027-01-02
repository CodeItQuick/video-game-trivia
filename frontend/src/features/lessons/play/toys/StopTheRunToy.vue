<script setup lang="ts">
/**
QUIZ-1413. A model works through 12 steps by itself, it goes wrong at one of them, and the
player presses Stop. QUIZ-1441: the words and the runs come from the lesson. QUIZ-1451: a step
can be a word of an answer.
*/
import { computed, nextTick, onMounted, onUnmounted, ref, useTemplateRef } from 'vue';
import AppButton from '../../../../components/AppButton.vue';
import type { PlayedLessonView } from '../../lesson-types';
import LessonHead from '../LessonHead.vue';
import LessonPanel from '../LessonPanel.vue';
import { endOf, isWrongStep, lateUnit, LOOP_TERMS, loopLabel, STOP_THE_RUN } from './stop-the-run';

// The bet is not on this screen, because a toy with no white side shows only the belief.
const { lesson } = defineProps<{ lesson: PlayedLessonView; bet?: number }>();
const emit = defineEmits<{ next: [] }>();

const STEP_MS = 1400;
const RADIUS = 235;

const phase = ref<'before' | 'running' | 'ended'>('before');
const runIndex = ref<0 | 1>(0);
const step = ref(0);
const isStoppedByPlayer = ref(false);
const isStepByStep = ref(false);
// Once true, the study and the way on stay, whatever the player does next.
const isPointMade = ref(false);

const words = computed(() => STOP_THE_RUN[lesson.id]!);
const run = computed(() => words.value.runs[runIndex.value]);
const end = computed(() => (phase.value === 'ended' ? endOf(run.value, step.value) : undefined));
const stepsLate = computed(() => end.value?.stepsLate);
const isLate = computed(() => (stepsLate.value ?? 0) > 0);
// The run is compared with the first answer or with the player's own prompt, so that stays in sight beside it.
const isCompared = computed(() => phase.value === 'running' && (words.value.unit === 'word' || words.value.isJobCompared === true));
const isCaught = computed(() => stepsLate.value === 0);
const status = computed(() => {
  if (end.value) {
    const late = stepsLate.value === undefined ? '' : ` ${stepsLate.value} ${lateUnit(stepsLate.value, words.value.unit)}.`;
    return `${end.value.headline}${late} ${end.value.line}`;
  }
  return step.value === 0 ? '' : `${LOOP_TERMS[words.value.unit].one} ${step.value}: ${run.value.steps[step.value - 1]}.`.replace(/([.?!]”?)\.$/, '$1');
});

/**
Step 1 stands at the top, and the steps go round as on a clock.
*/
const placeOf = (number: number) => {
  const angle = ((number - 1) / run.value.steps.length) * 2 * Math.PI;
  return { x: RADIUS * Math.sin(angle), y: -RADIUS * Math.cos(angle) };
};
const toneOf = (number: number) => {
  if (number > step.value) {return 'waiting';}
  if (stepsLate.value === undefined) {return number === step.value ? 'now' : 'done';}
  return isWrongStep(run.value, number) ? 'wrong' : 'done';
};
const names = computed(() => {
  if (stepsLate.value === undefined) {return [];}
  const { firstGoodStop, rightName, wrongStep, wrongName } = run.value;
  const marks = rightName ? [{ number: firstGoodStop, lines: rightName }] : [];
  // A run that was stopped in time may not have reached the wrong step.
  if (step.value >= wrongStep) {marks.push({ number: wrongStep, lines: wrongName });}
  // A step has room for one name.
  if (isStoppedByPlayer.value && step.value > wrongStep) {marks.push({ number: step.value, lines: ['You hit', 'stop here'] });}
  return marks;
});
const circles = computed(() => run.value.steps.map((_text, index) => {
  const number = index + 1;
  const tone = toneOf(number);
  const place = placeOf(number);
  const before = placeOf(index);
  // A wrong step among right ones has more than its color to show it.
  const isWrongAmongRight = tone === 'wrong' && run.value.wrongSteps !== undefined;
  const isLarge = tone === 'now' || isWrongAmongRight || names.value.some(name => name.number === number);
  const isPathWrong = tone === 'wrong' && toneOf(index) === 'wrong';
  return {
    number,
    tone,
    ...place,
    radius: isLarge ? 42 : 32,
    // The closing arc from step 12 to step 1 is not work that ran, so the ring under it shows.
    arc: tone === 'waiting' || index === 0 ? '' : `M${before.x} ${before.y}A${RADIUS} ${RADIUS} 0 0 1 ${place.x} ${place.y}`,
    arcTone: isPathWrong ? 'wrong' : 'done',
  };
}));
/**
A name stands outside the loop: right of a step on the right half, left on the left half, and under step 7.
*/
const placedNames = computed(() => names.value.map(name => {
  const { x, y } = placeOf(name.number);
  if (Math.abs(x) < 1) {return { ...name, x: 0, y: y + 74, anchor: 'middle' };}
  return { ...name, x: x + Math.sign(x) * 57, y: y - 5.5, anchor: x > 0 ? 'start' : 'end' };
}));

const panel = useTemplateRef('panel');
const headline = useTemplateRef('headline');
const stopButton = useTemplateRef('stopButton');
const loop = useTemplateRef('loop');

/**
When the control that had the focus went away, the focus moves to what replaced it.
*/
const moveLostFocus = async (target: () => HTMLElement | undefined) => {
  await nextTick();
  if (document.activeElement !== document.body) {return;}
  target()?.focus();
};

const timer = ref<ReturnType<typeof setInterval>>();
const stopTimer = () => {
  clearInterval(timer.value);
  timer.value = undefined;
};

const finish = () => {
  stopTimer();
  phase.value = 'ended';
  if (stepsLate.value !== undefined) {isPointMade.value = true;}
  void moveLostFocus(() => headline.value ?? undefined);
};
const goOn = () => {
  if (step.value === run.value.steps.length) {
    finish();
    return;
  }
  step.value += 1;
};

// The click comes when the press ends, and the run may have moved on by then.
const pressedAt = ref<{ step: number; isPointer: boolean }>();
const press = (event: Event, isPointer: boolean) => {
  // A key that is held down repeats. The press began with the first one.
  const isHeldDown = event instanceof KeyboardEvent && event.repeat;
  if (isHeldDown) {return;}
  pressedAt.value = { step: step.value, isPointer };
};
const stop = (event: MouseEvent) => {
  // The click of a key or a screen reader has detail 0. A press that slid off the button stopped nothing.
  const isPointerClick = event.detail > 0;
  if (pressedAt.value?.isPointer === isPointerClick) {step.value = pressedAt.value.step;}
  isStoppedByPlayer.value = true;
  finish();
};

const start = () => {
  pressedAt.value = undefined;
  isStoppedByPlayer.value = false;
  step.value = 1;
  phase.value = 'running';
  isStepByStep.value = globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isStepByStep.value) {timer.value = setInterval(goOn, STEP_MS);}
  void moveLostFocus(() => stopButton.value?.$el);
  // On a phone the player scrolled past the loop to reach the button. jsdom has no scrollIntoView.
  loop.value?.scrollIntoView?.({ block: 'nearest' });
};
const runAgain = () => {
  runIndex.value = runIndex.value === 0 ? 1 : 0;
  start();
};
const showAnswer = () => {
  runIndex.value = 0;
  isStoppedByPlayer.value = false;
  step.value = run.value.steps.length;
  finish();
};

// The lesson page only hides a step that the player leaves. A run that they cannot see stops,
// and it waits at its start for them to come back.
const leaving = new MutationObserver(() => {
  const isHidden = panel.value?.$el.style.display === 'none';
  if (!isHidden || !timer.value) {return;}
  stopTimer();
  phase.value = 'before';
  step.value = 0;
});
onMounted(() => {
  leaving.observe(panel.value!.$el, { attributeFilter: ['style'] });
});
onUnmounted(() => {
  leaving.disconnect();
  stopTimer();
});
</script>

<template>
  <LessonPanel ref="panel" :lesson="lesson" class="stop-run" :class="{ 'stop-run--compared': isCompared }">
    <LessonHead :lesson="lesson" current="play" class="stop-run__head" />

    <div class="stop-run__words" :class="{ 'stop-run__words--running': phase === 'running' }">
      <p class="stop-run__belief">“{{ lesson.bet.belief }}”</p>
      <h1 ref="headline" tabindex="-1" class="stop-run__headline" :class="{ 'stop-run__headline--verdict stamp-in': end }">{{ end?.headline ?? words.headline }}</h1>
      <p class="stop-run__line">{{ end?.line ?? words.line }}</p>
      <p v-if="!end" class="stop-run__job">{{ words.jobLabel }}: {{ run.job }}</p>
      <p v-if="isPointMade" class="stop-run__study">{{ lesson.play.study }}</p>

      <div class="stop-run__actions">
        <AppButton v-if="phase === 'before'" class="stop-run__start panel-button" @click="start">{{ words.startButton }}</AppButton>
        <AppButton v-if="phase === 'running'" ref="stopButton" class="stop-run__stop panel-button" @pointerdown="press($event, true)" @keydown.space="press($event, false)" @keydown.enter="press($event, false)" @click="stop">Stop</AppButton>
        <AppButton v-if="phase === 'running' && isStepByStep" class="stop-run__next-step panel-button panel-button--outlined" @click="goOn">Next step</AppButton>
        <AppButton v-if="isCaught" class="stop-run__use panel-button" @click="emit('next')">Use it on a real job</AppButton>
        <AppButton v-if="end" class="stop-run__again panel-button" :class="{ 'panel-button--outlined': isCaught }" @click="runAgain">{{ words.againButton }}</AppButton>
        <span v-if="isLate" class="stop-run__dare">Can you catch it sooner?</span>
      </div>

      <ol v-if="phase === 'running'" class="stop-run__steps">
        <li v-for="(text, index) in run.steps.slice(0, step)" :key="index">{{ text }}</li>
      </ol>
      <AppButton v-if="isPointMade && !isCaught" class="stop-run__use stop-run__use--second panel-button panel-button--outlined" @click="emit('next')">Use it on a real job</AppButton>
      <AppButton v-if="!isPointMade" variant="text" class="stop-run__skip panel-skip" @click="showAnswer">Show me the answer</AppButton>
      <p v-else class="stop-run__note">{{ lesson.play.note }}</p>
      <p class="sr-only" role="status">{{ status }}</p>
    </div>

    <div class="stop-run__side">
      <div ref="loop" class="stop-run__loop">
        <svg viewBox="-275 -275 550 550" role="img" :aria-label="loopLabel(run, step, end, words.unit)">
          <circle :r="RADIUS" class="loop-ring" />
          <path v-for="circle in circles" :key="circle.number" :d="circle.arc" :class="`loop-arc loop-arc--${circle.arcTone}`" />
          <g v-for="circle in circles" :key="circle.number" :class="`loop-step loop-step--${circle.tone}`">
            <circle :cx="circle.x" :cy="circle.y" :r="circle.radius" />
            <text :x="circle.x" :y="circle.y + 9" text-anchor="middle">{{ circle.number }}</text>
          </g>
          <text v-for="name in placedNames" :key="name.number" :x="name.x" :y="name.y" :text-anchor="name.anchor" class="loop-name">
            <tspan v-for="(line, index) in name.lines" :key="line" :x="name.x" :dy="index * 27">{{ line }}</tspan>
          </text>
        </svg>
        <!-- The status line and the list say the same to a screen reader. -->
        <div class="stop-run__middle" aria-hidden="true">
          <template v-if="stepsLate !== undefined">
            <p class="stop-run__late">{{ stepsLate }}</p>
            <p class="stop-run__unit">{{ lateUnit(stepsLate, words.unit) }}</p>
          </template>
          <template v-else-if="step > 0">
            <p class="stop-run__number">{{ step }}</p>
            <p class="stop-run__text">{{ run.steps[step - 1] }}</p>
          </template>
        </div>
      </div>
      <!-- On a phone there is no room beside the loop, so each name stands under it with the number of its step. -->
      <ul v-if="names.length > 0" class="stop-run__names" aria-hidden="true">
        <li v-for="name in names" :key="name.number"><span class="stop-run__badge" :class="{ 'stop-run__badge--done': toneOf(name.number) === 'done' }">{{ name.number }}</span>{{ name.lines.join(' ') }}</li>
      </ul>
    </div>
  </LessonPanel>
</template>

<style scoped>
.stop-run {
  padding: 24px;
}

.stop-run__side {
  order: 1;
  margin-top: 20px;
}

.stop-run__words {
  display: flex;
  flex-direction: column;
  order: 2;
  margin-top: 20px;
}

.stop-run__headline {
  margin: 4px 0 12px;
  font-size: 2.875rem;
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.045em;
  transform-origin: left;
}

.stop-run__headline--verdict {
  font-size: 4.5rem;
  letter-spacing: -0.05em;
}

/* It takes the focus for a screen reader, and it is no control. */
.stop-run__headline:focus-visible {
  outline: none;
}

.stop-run__line {
  font-size: 1.1875rem;
  font-weight: 600;
  line-height: 1.35;
}

.stop-run__line,
.stop-run__study {
  text-wrap: pretty;
}

.stop-run__job {
  margin-top: 4px;
}

.stop-run__study {
  margin-top: 16px;
}

.stop-run__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 24px;
  margin-top: 24px;
}

.stop-run__use--second {
  margin-top: 14px;
}

/* A player who runs it again has read the study. It moves under the list, so Stop stays where it was. */
.stop-run__words--running :is(.stop-run__study, .stop-run__use--second, .stop-run__note) {
  order: 1;
}

.stop-run__dare {
  width: 100%;
  text-align: center;
}

/* It holds the height of all 12 steps from the start, so nothing under it moves. */
.stop-run__steps {
  min-height: calc(12 * 1.45em);
  margin-top: 20px;
  padding-left: 2em;
  font-size: 1rem;
  line-height: 1.45;
  list-style: decimal;
}

.stop-run__steps li::marker {
  color: var(--cover-light);
  font-variant-numeric: normal;
}

.stop-run__skip {
  margin-top: 20px;
}

.stop-run__note {
  margin-top: 24px;
  color: var(--cover-light);
  font-size: 1rem;
}

.stop-run__loop {
  container-type: inline-size;
  position: relative;
  /* The last part keeps the text in the middle in view on a phone that lies on its side. */
  width: min(100%, 420px, max(240px, 100dvh - 200px));
  margin-inline: auto;
}

.stop-run__loop svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.loop-ring {
  fill: none;
  stroke: var(--cover-mid);
  stroke-width: 10;
}

.loop-arc {
  fill: none;
  stroke: var(--cover-light);
  stroke-width: 10;
}

.loop-arc--wrong {
  stroke: var(--cover-highlight);
}

.loop-step circle {
  fill: var(--cover-light);
  stroke: var(--cover-base);
  stroke-width: 6;
}

.loop-step text {
  fill: var(--color-text-primary);
  font-size: 28px;
  font-weight: 700;
}

.loop-step--waiting circle {
  fill: var(--cover-base);
  stroke: var(--cover-mid);
}

.loop-step--waiting text {
  fill: var(--cover-light);
}

.loop-step--now circle {
  fill: white;
}

.loop-step--wrong circle {
  fill: var(--cover-highlight);
}

.loop-name {
  display: none;
  fill: white;
  font-size: 22px;
  font-weight: 600;
}

/* The space inside the ring of circles. */
.stop-run__middle {
  position: absolute;
  inset: 17%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.stop-run__late,
.stop-run__number {
  font-size: 25cqi;
  font-weight: 700;
  line-height: 0.9;
  letter-spacing: -0.04em;
}

.stop-run__number {
  font-size: 15cqi;
}

.stop-run__unit {
  margin-top: 8px;
  font-size: 5.2cqi;
  font-weight: 600;
}

.stop-run__text {
  margin-top: 8px;
  max-width: 100%;
  font-size: max(1.0625rem, 5cqi);
  font-weight: 600;
  line-height: 1.25;
  text-wrap: balance;
  overflow-wrap: break-word;
}

.stop-run__names {
  display: grid;
  gap: 8px;
  width: max-content;
  margin: 16px auto 0;
  font-size: 1rem;
  font-weight: 600;
}

.stop-run__names li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stop-run__badge {
  display: grid;
  place-items: center;
  min-width: 28px;
  height: 28px;
  border-radius: var(--corner-full);
  background-color: var(--cover-highlight);
  color: var(--color-text-primary);
}

/* The same color as its step in the loop. */
.stop-run__badge--done {
  background-color: var(--cover-light);
}

/* On a phone the page is longer than the screen. While the run goes on, Stop sits at its foot, as the
   step buttons of a lesson do, so the loop and Stop are in view together. The panel leaves room for it. */
@media (max-width: 1023px) {
  .stop-run:has(.stop-run__words--running) {
    padding-bottom: 104px;
  }

  /* Clear of the site header above it and of the Stop button under it. */
  .stop-run__loop {
    scroll-margin-block: 140px 96px;
  }

  /* The first answer moves from under the headline to right under the loop, and the Stop button leaves room for both. */
  .stop-run--compared .stop-run__loop {
    scroll-margin-bottom: 172px;
  }

  .stop-run--compared .stop-run__words {
    margin-top: 12px;
  }

  .stop-run--compared .stop-run__job {
    order: -1;
    margin-bottom: 20px;
  }

  .stop-run__words--running .stop-run__actions {
    position: fixed;
    inset-inline: 0;
    bottom: 0;
    z-index: 10;
    flex-wrap: nowrap;
    gap: 12px;
    margin: 0;
    padding: 12px 24px max(12px, env(safe-area-inset-bottom));
    border-top: 1px solid var(--cover-mid);
    background-color: var(--cover-base);
  }

  .stop-run__words--running .stop-run__actions .panel-button {
    padding-inline: 16px;
  }
}

@media (min-width: 1024px) {
  .stop-run {
    display: grid;
    grid-template-rows: auto 1fr;
    grid-template-columns: minmax(0, 510fr) minmax(0, 660fr);
    column-gap: 16px;
    padding: 40px 0 0 56px;
  }

  /* In the middle of the panel at its smallest, so the loop stays put when the list makes it higher. */
  .stop-run__side {
    display: grid;
    align-content: center;
    order: 0;
    grid-area: 1 / 2 / 3 / 3;
    align-self: start;
    min-height: calc(100dvh - 8.5rem - 80px);
    margin-top: 0;
  }

  .stop-run__words {
    order: 0;
    margin-top: 48px;
  }

  .stop-run__belief {
    font-size: 1.375rem;
  }

  .stop-run__headline {
    margin: 8px 0 20px;
    font-size: clamp(3.25rem, 5vw, 4rem);
  }

  .stop-run__headline--verdict {
    margin-bottom: 24px;
    font-size: clamp(5rem, 8.1vw, 6.5rem);
  }

  .stop-run__line {
    font-size: 1.5rem;
  }

  .stop-run__job {
    margin-top: 8px;
  }

  .stop-run__actions {
    margin-top: 28px;
  }

  .stop-run__use--second {
    align-self: flex-start;
  }

  .stop-run__dare {
    width: auto;
  }

  .stop-run__skip,
  .stop-run__note {
    margin-top: auto;
    margin-bottom: 36px;
    padding-top: 20px;
  }

  /* The names stand beside the loop, in the space that this leaves on both sides. */
  .stop-run__loop {
    width: 66%;
  }

  .loop-step text {
    font-size: 26px;
  }

  .loop-name {
    display: block;
  }

  .stop-run__names {
    display: none;
  }
}
</style>
