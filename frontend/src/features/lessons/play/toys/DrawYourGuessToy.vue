<script setup lang="ts">
/**
QUIZ-1418. The player draws how much time AI saved, and then sees what the developers of a
real trial expected, what they felt, and what the clock said. QUIZ-1440: or how often a model
was right in June, in a chart that stands on the ground. QUIZ-1450: or how far tricks got beginners.
*/
import { computed, nextTick, onMounted, ref, useTemplateRef } from 'vue';
import AppButton from '../../../../components/AppButton.vue';
import type { PlayedLessonView } from '../../lesson-types';
import BeliefStrip from '../BeliefStrip.vue';
import LessonHead from '../LessonHead.vue';
import LessonPanel from '../LessonPanel.vue';
import { DRAWINGS } from './draw-your-guess';

const { lesson, bet } = defineProps<{ lesson: PlayedLessonView; bet?: number }>();
const emit = defineEmits<{ next: [] }>();

// PlayScreen gives this toy only to a lesson that names it, and a test checks that each has a drawing.
const drawing = DRAWINGS[lesson.id]!;

const guess = ref(drawing.slider.start);
const done = ref(false);

const bars = computed(() => (done.value ? [...drawing.given, ...drawing.revealed] : drawing.given));

// On a phone the bottom of these two guesses stands where the clock has its caption.
const isOverCaption = computed(() => guess.value === -20 || guess.value === -25);

// The answer has a column of its own here, and the clock of the trial shares the one of the guess.
const isApart = !drawing.fromGround && drawing.revealed.some(bar => bar.kind === 'answer');

// A bar with no height is only its handle, at the foot of the chart.
const isFlatAtStart = drawing.fromGround && drawing.slider.start === 0;
// Such a bar is only a few pixels high, so its number is large.
const isTiny = (percent: number) => drawing.fromGround && percent < drawing.slider.max * 0.15;
const guessColumn = useTemplateRef<HTMLElement>('guessColumn');
const question = useTemplateRef<HTMLElement>('question');
onMounted(() => {
  // A short screen can end above the handle. On the ground its caption is below it, so that comes into view.
  const lowest = drawing.fromGround ? '.draw__caption' : '.draw__handle';
  // The lesson page scrolls to its top when a step opens, so this waits for that. jsdom has no scrollIntoView.
  // The question comes after it, so the header doesn't cover it when they don't both fit. The handle
  // comes last, because on a very short screen the player has to see what to pull.
  const showBar = () => {
    for (const element of [guessColumn.value?.querySelector(lowest), question.value, guessColumn.value?.querySelector('.draw__handle')]) {element?.scrollIntoView?.({ block: 'nearest' });}
  };
  requestAnimationFrame(() => {
    showBar();
    // The page can grow by a line when its font arrives. jsdom has no fonts.
    const { fonts } = document;
    void fonts?.ready.then(showBar);
  });
});

const label = computed(() => drawing.labelFor(guess.value));
const result = computed(() => drawing.resultFor(guess.value));

// The button that was pressed goes away, so the focus moves to the headline that answers it.
const headline = useTemplateRef<HTMLElement>('headline');
const chart = useTemplateRef<HTMLElement>('chart');
const reveal = async () => {
  done.value = true;
  await nextTick();
  // The focus alone would put the headline in the middle of the screen, and the answers below it.
  headline.value?.focus({ preventScroll: true });
  const captions = drawing.fromGround ? chart.value!.querySelectorAll('.draw__caption') : [];
  // The headline comes last, so it's the one in view when they don't all fit. jsdom has no scrollIntoView.
  for (const element of [...captions, headline.value]) {element?.scrollIntoView?.({ block: 'nearest' });}
};
</script>

<template>
  <!-- On a phone the chart stands between the words and the button. So the order and the bar are on one
       screen, and a keyboard meets the bar before the button. -->
  <LessonPanel :lesson="lesson" class="lesson-panel--split draw">
    <div class="lesson-panel__paper draw__words">
      <LessonHead :lesson="lesson" current="play" ground="light" />
      <BeliefStrip :belief="lesson.bet.belief" :bet="bet" class="draw__strip" />
      <h1 ref="headline" tabindex="-1" class="draw__headline" :class="{ 'stamp-in': done }">{{ done ? drawing.verdict : drawing.order }}</h1>
      <p v-if="done" class="draw__line">{{ drawing.lineFor(guess) }}</p>
      <p v-else id="draw-question" ref="question" class="draw__line draw__question">{{ drawing.question }}</p>
      <p v-if="done && drawing.takeaway" class="draw__line draw__takeaway">{{ drawing.takeaway }}</p>
      <p class="sr-only" role="status">{{ done ? result : '' }}</p>
    </div>

    <div class="lesson-panel__side draw__side">
      <div ref="chart" class="draw__chart" :class="{ 'draw__chart--ground': drawing.fromGround, 'draw__chart--apart': isApart, 'draw__chart--flat': isFlatAtStart, 'draw__chart--done': done }" :style="{ '--above': drawing.slider.max }">
        <div role="img" :aria-label="done ? result : drawing.pictureFor(guess)">
          <div
            v-for="bar in bars"
            :key="bar.kind"
            class="draw__column"
            :class="[`draw__column--${bar.kind}`, { 'draw__column--lowered': bar.kind === 'clock' && isOverCaption, 'draw__column--tiny': isTiny(bar.percent) }]"
            :style="{ '--percent': Math.abs(bar.percent) }"
          >
            <div v-if="bar.percent < 0" class="draw__bar"><strong>{{ -bar.percent }}%</strong> slower</div>
            <template v-else>
              <span class="draw__value">{{ bar.label }}</span>
              <div class="draw__bar" />
            </template>
            <span class="draw__caption">{{ bar.caption }}</span>
          </div>
          <div class="draw__middle" />
          <div
            ref="guessColumn"
            class="draw__column draw__column--guess"
            :class="{ 'draw__column--slower': guess < 0, 'draw__column--done': done }"
            :style="{ '--percent': Math.abs(guess) }"
          >
            <span class="draw__value">{{ done ? drawing.drewFor(guess) : label }}</span>
            <div class="draw__bar"><span class="draw__handle" /></div>
            <span v-if="!done && drawing.guessCaption" class="draw__caption">{{ drawing.guessCaption }}</span>
          </div>
        </div>
        <!-- It reaches over the drawn bar too, so the player can pull the bar itself. -->
        <input
          v-if="!done"
          v-model.number="guess"
          type="range"
          class="draw__slider"
          :min="drawing.slider.min"
          :max="drawing.slider.max"
          :step="drawing.slider.step"
          aria-label="Your guess"
          aria-orientation="vertical"
          aria-describedby="draw-question"
          :aria-valuetext="label"
        >
      </div>
    </div>

    <div class="lesson-panel__paper draw__way-on">
      <template v-if="done">
        <p class="draw__study">{{ lesson.play.study }}</p>
        <p class="draw__note">{{ lesson.play.note }}</p>
        <AppButton class="panel-button" @click="emit('next')">{{ drawing.wayOn }}</AppButton>
      </template>
      <template v-else>
        <AppButton class="panel-button" @click="reveal">{{ drawing.button }}</AppButton>
        <AppButton variant="text" class="panel-skip" @click="reveal">Show me the answer</AppButton>
      </template>
    </div>
  </LessonPanel>
</template>

<style scoped>
/* The panel is white here, so no wine shows at the corners of the white side. */
.draw {
  background-color: var(--color-bg);
}

.draw__words {
  flex: none;
  padding-bottom: 20px;
}

.draw__strip {
  margin-top: 20px;
}

.draw__headline {
  /* The sticky header does not cover it. */
  scroll-margin-top: 6rem;
  margin: 16px 0 10px;
  font-size: 3.25rem;
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.05em;
}

/* It only takes the focus from the pressed button. It is no control, so it has no ring. */
.draw__headline:focus-visible {
  outline: none;
}

.draw__line {
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.35;
  text-wrap: pretty;
}

.draw__question {
  scroll-margin-top: 6rem;
}

.draw__takeaway {
  margin-top: 10px;
}

.draw__way-on {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  text-wrap: pretty;
}

.draw__note {
  margin-bottom: 8px;
  font-size: 1rem;
  color: var(--color-text-secondary);
}

.draw__side {
  align-items: stretch;
  padding: 20px 16px;
  background-color: var(--cover-base);
  /* The bars and the slider are backgrounds, and forced colors would take them away. */
  forced-color-adjust: none;
}

/* `--unit` is the height of one percent, and `--zero` is how far down the line stands.
   The slider goes `--above` percent up from the line, which the drawing sets, and `--below` percent
   down from it. */
.draw__chart {
  --unit: 4px;
  --below: 40;
  --foot: 16px;
  --zero: calc(var(--above) * var(--unit) + 64px);
  --strip: 44px;
  --guess-width: 31%;
  --thumb: 30px;
  --outset: 16px;

  position: relative;
  height: calc(var(--zero) + var(--below) * var(--unit) + var(--foot));
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.2;
  text-align: center;
}

/* The captions stand under the ground, below a handle that is pulled all the way down. Each of these
   charts is as high as the others, whatever its highest percent is. On a short screen they are lower,
   so the page header leaves the question in view. */
.draw__chart--ground {
  --unit: calc(clamp(200px, 100svh - 384px, 300px) / var(--above));
  --below: 0;
  --foot: 48px;
  --guess-width: 27%;
}

/* Lower on a short screen, so the handle at 0 is in view when the toy opens. */
.draw__chart--flat {
  --unit: clamp(1.6px, calc((100svh - 684px) / 100), 3px);
}

/* The margin leaves room for one more line of text above, because the page grows by that when its font arrives. */
.draw__chart--ground .draw__caption {
  scroll-margin-bottom: 40px;
}

/* With nothing behind the guess, its outline needs no extra room around it. */
.draw__chart--apart {
  --guess-width: 27%;
  --outset: 0px;
}

.draw__middle {
  position: absolute;
  z-index: 1;
  top: calc(var(--zero) - 1.5px);
  left: 0;
  right: calc(var(--strip) / 2);
  height: 3px;
  background-color: white;
}

.draw__column {
  --bar-delay: 0ms;

  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 23.5%;
}

.draw__column--felt {
  --bar-delay: 300ms;

  left: 27%;
}

.draw__column--clock,
.draw__column--guess {
  left: auto;
  right: var(--strip);
  width: var(--guess-width);
}

.draw__column--clock {
  --bar-delay: 600ms;

  z-index: 1;
}

.draw__bar {
  position: absolute;
  bottom: calc(100% - var(--zero));
  width: 100%;
  height: calc(var(--percent) * var(--unit));
  background-color: var(--cover-mid);
  transform-origin: bottom;
  animation: draw-grow var(--duration-base) var(--ease-out) var(--bar-delay) backwards;
}

.draw__column--felt .draw__bar {
  background-color: var(--cover-light);
}

.draw__column--clock .draw__bar {
  top: var(--zero);
  bottom: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-top: 10px;
  background-color: var(--cover-highlight);
  color: var(--color-text-primary);
  font-weight: 700;
  transform-origin: top;
}

.draw__bar strong {
  font-size: 1.75rem;
  line-height: 1;
  letter-spacing: -0.03em;
}

.draw__value,
.draw__caption {
  position: absolute;
  left: 0;
  width: 100%;
  animation: fade-in var(--duration-base) var(--ease-out) var(--bar-delay) backwards;
}

.draw__value {
  bottom: calc(100% - var(--zero) + var(--percent) * var(--unit) + 10px);
  padding-inline: 8px;
  font-weight: 700;
  text-wrap: balance;
}

.draw__caption {
  top: calc(var(--zero) + 10px);
}

.draw__column--clock .draw__caption {
  top: calc(var(--zero) + var(--percent) * var(--unit) + 8px);
  left: 50%;
  width: max-content;
  background-color: var(--cover-base);
  translate: -50%;
}

@media (max-width: 1023.98px) {
  /* The verdict takes more room than the question, so the chart gives some up to keep its captions on the screen. */
  .draw__chart--ground.draw__chart--done:not(.draw__chart--flat) {
    --unit: calc(clamp(150px, 100svh - 494px, 300px) / var(--above));
  }

  /* Under a guess of 25, and under the half of its handle that hangs below it. */
  .draw__column--lowered .draw__caption {
    top: calc(var(--zero) + 25 * var(--unit) + 18px);
  }
}

/* A caption can take three lines here. */
@media (max-width: 389.98px) {
  .draw__chart--ground {
    --foot: 68px;
  }
}

/* The site header takes one more line here. */
@media (max-width: 339.98px) {
  .draw__headline,
  .draw__question {
    scroll-margin-top: 9rem;
  }

  /* With more room under the handle, the header covers a long question. */
  .draw__column--guess .draw__handle {
    scroll-margin-bottom: 8px;
  }
}

/* The guess is an outline. Its handle stands over the middle line. */
.draw__column--guess {
  z-index: 2;
}

.draw__column--guess .draw__bar {
  border: 3px dashed var(--cover-light);
  border-bottom: 0;
  background-color: transparent;
  animation: none;
}

.draw__column--guess .draw__value {
  bottom: calc(100% - var(--zero) + var(--percent) * var(--unit) + 24px);
  padding-inline: 0;
  animation: none;
}

.draw__handle {
  position: absolute;
  /* The page grows by a line when its font arrives. */
  scroll-margin-bottom: 40px;
  top: calc(var(--thumb) / -2 - 1.5px);
  left: calc(50% - var(--thumb) / 2);
  width: var(--thumb);
  height: var(--thumb);
  border-radius: var(--corner-full);
  background-color: var(--cover-light);
  /* The ring keeps it apart from the bar of the clock. */
  box-shadow: 0 0 0 3px var(--cover-base);
}

.draw__column--slower .draw__bar {
  top: var(--zero);
  bottom: auto;
  border-top: 0;
  border-bottom: 3px dashed var(--cover-light);
}

.draw__column--slower .draw__value {
  bottom: calc(100% - var(--zero) + 24px);
}

.draw__column--slower .draw__handle {
  top: auto;
  bottom: calc(var(--thumb) / -2 - 1.5px);
}

/* Below zero the guess and the clock hang from the same line. So the outline goes around the bar
   of the clock, behind its words, with the handle at the free corner. */
.draw__column--slower.draw__column--done {
  z-index: 0;
}

.draw__column--slower.draw__column--done .draw__bar {
  left: calc(var(--outset) * -1);
  width: calc(100% + 2 * var(--outset));
}

.draw__column--slower.draw__column--done .draw__handle {
  left: calc(100% - var(--thumb) / 2);
}

.draw__chart--apart .draw__column--slower.draw__column--done .draw__handle {
  left: calc(50% - var(--thumb) / 2);
}

/* The given bar, the answer and the guess each have a column of their own, and their words wrap inside
   it. So no guess covers the words of another bar. The place of the answer is empty until it comes. */
.draw__column--given,
.draw__column--answer,
.draw__column--lowest,
.draw__column--highest {
  width: var(--guess-width);
}

.draw__column--answer,
.draw__column--highest {
  left: 30.5%;
}

.draw__column--given .draw__bar,
.draw__column--lowest .draw__bar {
  background-color: var(--cover-light);
}

.draw__column--answer .draw__bar,
.draw__column--highest .draw__bar {
  background-color: var(--cover-highlight);
}

/* The number of such a bar does the talking. */
.draw__column--tiny .draw__value {
  font-size: 1.75rem;
  line-height: 1;
}

/* The column is narrower than such a number here. */
@media (max-width: 359.98px) {
  .draw__column--tiny .draw__value {
    padding-inline: 0;
    font-size: 1.25rem;
  }
}

/* They stand there from the start, so they have no entrance. */
.draw__column--given .draw__bar,
.draw__column--given .draw__value,
.draw__column--given .draw__caption,
.draw__column--guess .draw__caption {
  animation: none;
}

.draw__chart--ground .draw__caption {
  top: calc(var(--zero) + 24px);
}

/* A vertical native range over the drawn bar and the strip beside it. The middle of its thumb is
   level with the edge of the bar, and the thumb is drawn in the strip only. */
.draw__slider {
  position: absolute;
  z-index: 3;
  top: calc(var(--zero) - var(--above) * var(--unit) - var(--thumb) / 2);
  right: 0;
  width: calc(var(--guess-width) + var(--strip));
  height: calc((var(--above) + var(--below)) * var(--unit) + var(--thumb));
  margin: 0;
  appearance: none;
  background: none;
  writing-mode: vertical-lr;
  direction: rtl;
  cursor: grab;
  touch-action: pan-x;
}

.draw__slider:active {
  cursor: grabbing;
}

.draw__slider::-webkit-slider-runnable-track {
  width: 100%;
  height: 100%;
  background: linear-gradient(var(--cover-light), var(--cover-light)) no-repeat right calc(var(--strip) / 2 - 2px) center / 4px 100%;
}

.draw__slider::-moz-range-track {
  width: 100%;
  height: 100%;
  background: linear-gradient(var(--cover-light), var(--cover-light)) no-repeat right calc(var(--strip) / 2 - 2px) center / 4px 100%;
}

.draw__slider::-webkit-slider-thumb {
  width: 100%;
  height: var(--thumb);
  appearance: none;
  background: radial-gradient(circle at calc(100% - var(--strip) / 2) 50%, white 14px, transparent 15px);
}

.draw__slider::-moz-range-thumb {
  width: 100%;
  height: var(--thumb);
  border: 0;
  border-radius: 0;
  background: radial-gradient(circle at calc(100% - var(--strip) / 2) 50%, white 14px, transparent 15px);
}

@keyframes draw-grow {
  from { scale: 1 0; }
}

@media (prefers-reduced-motion: reduce) {
  .draw__bar,
  .draw__value,
  .draw__caption {
    animation: none;
  }
}

@media (min-width: 1024px) {
  .draw {
    grid-template-columns: 7fr 9fr;
    grid-template-rows: auto 1fr;
  }

  .draw__words {
    padding: 40px 40px 0;
  }

  .draw__way-on {
    padding: 14px 40px 32px;
  }

  .draw__way-on > .panel-button:first-child {
    margin-top: 10px;
  }

  .draw__side {
    grid-area: 1 / 2 / 3;
    padding: 24px 12px 24px 0;
  }

  .draw__strip {
    margin-top: 18px;
  }

  .draw__headline {
    margin: 18px 0;
    font-size: 5.5rem;
  }

  .draw__line {
    font-size: 1.375rem;
  }

  .draw__chart {
    --unit: 8px;
    --strip: 60px;
    --guess-width: 28%;

    font-size: 1.25rem;
  }

  .draw__chart--ground {
    --unit: calc(550px / var(--above));
    --guess-width: 24%;
  }

  .draw__chart--apart {
    --guess-width: 24%;
  }

  .draw__chart--flat {
    --unit: clamp(4px, calc((100svh - 260px) / 100), 5.5px);
  }

  .draw__chart--ground .draw__caption {
    scroll-margin-bottom: 16px;
  }

  .draw__middle {
    left: 4.5%;
  }

  .draw__column {
    left: 7.5%;
    width: 22%;
  }

  .draw__column--felt {
    left: 32.5%;
  }

  .draw__column--answer,
  .draw__column--highest {
    left: 37.25%;
  }

  .draw__column--given,
  .draw__column--answer,
  .draw__column--lowest,
  .draw__column--highest {
    width: var(--guess-width);
  }

  .draw__column--clock,
  .draw__column--guess {
    left: auto;
    width: var(--guess-width);
  }

  .draw__value,
  .draw__column--clock .draw__bar {
    font-size: 1.375rem;
  }

  .draw__value {
    padding-inline: 0;
  }

  .draw__column--tiny .draw__value {
    font-size: 2.875rem;
  }

  .draw__column--guess .draw__value {
    left: -30px;
    width: calc(100% + 60px);
  }

  .draw__bar strong {
    font-size: 2.875rem;
  }

  .draw__caption {
    top: calc(var(--zero) + 16px);
  }

  .draw__column--clock .draw__caption {
    top: calc(var(--zero) + var(--percent) * var(--unit) + 16px);
  }
}
</style>
