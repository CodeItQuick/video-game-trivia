<script setup lang="ts">
/**
QUIZ-1418. The player draws how much time AI saved, and then sees what the developers of a
real trial expected, what they felt, and what the clock said.
*/
import { computed, nextTick, ref, useTemplateRef } from 'vue';
import AppButton from '../../../../components/AppButton.vue';
import type { PlayedLessonView } from '../../lesson-types';
import BeliefStrip from '../BeliefStrip.vue';
import LessonHead from '../LessonHead.vue';
import LessonPanel from '../LessonPanel.vue';
import { drewFor, GUESS_LIMIT, GUESS_STEP, labelFor, lineFor, TRIAL } from './draw-your-guess';

const { lesson, bet } = defineProps<{ lesson: PlayedLessonView; bet?: number }>();
const emit = defineEmits<{ next: [] }>();

const guess = ref(0);
const done = ref(false);

// On a phone the bottom of these two guesses stands where the clock has its caption.
const isOverCaption = computed(() => guess.value === -20 || guess.value === -25);

const label = computed(() => labelFor(guess.value));
const result = computed(() => (
  `Developers expected to be ${labelFor(TRIAL.expected)}, and afterwards felt ${labelFor(TRIAL.felt)}. ${drewFor(guess.value)}. The clock said ${labelFor(TRIAL.clock)}.`
));

// The button that was pressed goes away, so the focus moves to the headline that answers it.
const headline = useTemplateRef<HTMLElement>('headline');
const reveal = async () => {
  done.value = true;
  await nextTick();
  headline.value?.focus();
};
</script>

<template>
  <!-- On a phone the chart stands between the words and the button. So the order and the bar are on one
       screen, and a keyboard meets the bar before the button. -->
  <LessonPanel :lesson="lesson" class="lesson-panel--split draw">
    <div class="lesson-panel__paper draw__words">
      <LessonHead :lesson="lesson" current="play" ground="light" />
      <BeliefStrip :belief="lesson.bet.belief" :bet="bet" class="draw__strip" />
      <h1 ref="headline" tabindex="-1" class="draw__headline" :class="{ 'stamp-in': done }">{{ done ? `${labelFor(TRIAL.clock)}.` : 'Draw it.' }}</h1>
      <p v-if="done" class="draw__line">{{ lineFor(guess) }}</p>
      <p v-else id="draw-question" class="draw__line">Experienced developers did real tasks, some with AI and some without. How much faster were they with it?</p>
      <p class="sr-only" role="status">{{ done ? result : '' }}</p>
    </div>

    <div class="lesson-panel__side draw__side">
      <div class="draw__chart">
        <div role="img" :aria-label="done ? result : `Your bar: ${label}.`">
          <template v-if="done">
            <div class="draw__column draw__column--expected" :style="{ '--percent': TRIAL.expected }">
              <span class="draw__value">{{ labelFor(TRIAL.expected) }}</span>
              <div class="draw__bar" />
              <span class="draw__caption">They expected</span>
            </div>
            <div class="draw__column draw__column--felt" :style="{ '--percent': TRIAL.felt }">
              <span class="draw__value">{{ labelFor(TRIAL.felt) }}</span>
              <div class="draw__bar" />
              <span class="draw__caption">They felt, after</span>
            </div>
            <div class="draw__column draw__column--clock" :class="{ 'draw__column--lowered': isOverCaption }" :style="{ '--percent': -TRIAL.clock }">
              <div class="draw__bar"><strong>{{ -TRIAL.clock }}%</strong> slower</div>
              <span class="draw__caption">The stopwatch</span>
            </div>
          </template>
          <div class="draw__middle" />
          <div
            class="draw__column draw__column--guess"
            :class="{ 'draw__column--slower': guess < 0, 'draw__column--done': done }"
            :style="{ '--percent': Math.abs(guess) }"
          >
            <span class="draw__value">{{ done ? drewFor(guess) : label }}</span>
            <div class="draw__bar"><span class="draw__handle" /></div>
          </div>
        </div>
        <!-- It reaches over the drawn bar too, so the player can pull the bar itself. -->
        <input
          v-if="!done"
          v-model.number="guess"
          type="range"
          class="draw__slider"
          :min="-GUESS_LIMIT"
          :max="GUESS_LIMIT"
          :step="GUESS_STEP"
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
        <AppButton class="panel-button" @click="emit('next')">So how would you check?</AppButton>
      </template>
      <template v-else>
        <AppButton class="panel-button" @click="reveal">Show me the clock</AppButton>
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

/* `--unit` is the height of one percent, and `--zero` is how far down the middle line stands. */
.draw__chart {
  --unit: 4px;
  --zero: calc(40 * var(--unit) + 64px);
  --strip: 44px;
  --guess-width: 31%;
  --thumb: 30px;
  --outset: 16px;

  position: relative;
  height: calc(var(--zero) + 40 * var(--unit) + 16px);
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.2;
  text-align: center;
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
  /* Under a guess of 25, and under the half of its handle that hangs below it. */
  .draw__column--lowered .draw__caption {
    top: calc(var(--zero) + 25 * var(--unit) + 18px);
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

/* A vertical native range over the drawn bar and the strip beside it. The middle of its thumb is
   level with the edge of the bar, and the thumb is drawn in the strip only. */
.draw__slider {
  position: absolute;
  z-index: 3;
  top: calc(var(--zero) - 40 * var(--unit) - var(--thumb) / 2);
  right: 0;
  width: calc(var(--guess-width) + var(--strip));
  height: calc(80 * var(--unit) + var(--thumb));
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
