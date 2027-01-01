<script setup lang="ts">
/**
QUIZ-1416. Ten dots land in one tight group, and the player puts a marker where they think the
answer is. The rings and the center come into the page only at the end, because they are the
answer. QUIZ-1449: the words, the dots and the verdicts come from the lesson. In a lesson with
`laterShots` the rings stand there from the start, and the answer is where those dots land.
*/
import { computed, nextTick, ref, useTemplateRef } from 'vue';
import AppButton from '../../../../components/AppButton.vue';
import type { PlayedLessonView } from '../../lesson-types';
import LessonHead from '../LessonHead.vue';
import LessonPanel from '../LessonPanel.vue';
import {
  CENTER, FIELD, FIND_THE_TARGET, MARKER_RADIUS, START,
  centerLabelFor, keepOnField, markerLabelFor, movedBy,
  type Point,
} from './find-the-target';

const { lesson } = defineProps<{ lesson: PlayedLessonView; bet?: number }>();
const emit = defineEmits<{ next: [] }>();

const RINGS = [300, 208, 120];

const words = computed(() => FIND_THE_TARGET[lesson.id]!);

const phase = ref<'waiting' | 'aiming' | 'shown'>('waiting');
const guess = ref<Point>(START);
const isPlaced = ref(false);

const field = useTemplateRef<HTMLElement>('field');
const marker = useTemplateRef<HTMLElement>('marker');
const headline = useTemplateRef<HTMLElement>('headline');

/**
On a phone the buttons are under the drawing, so what they change there can be off the screen.
jsdom has no scrollIntoView.
*/
const focusBesideField = (element: HTMLElement | null) => {
  element?.focus({ preventScroll: true });
  field.value?.scrollIntoView?.({ block: 'nearest' });
};

const fire = async () => {
  phase.value = 'aiming';
  await nextTick();
  focusBesideField(marker.value);
};

const place = (event: MouseEvent) => {
  if (phase.value !== 'aiming') {return;}
  isPlaced.value = true;
  // Enter on the marker is a click with no pointer. It keeps the marker where it is.
  if (event.detail === 0) {return;}
  const { left, top, width, height } = field.value!.getBoundingClientRect();
  guess.value = keepOnField({
    x: ((event.clientX - left) / width) * FIELD.width,
    y: ((event.clientY - top) / height) * FIELD.height,
  });
  // The press on the field took the focus away, and the arrow keys need it on the marker.
  marker.value?.focus({ preventScroll: true });
};

const move = (event: KeyboardEvent) => {
  // Alt and an arrow is a shortcut of the browser.
  if (event.altKey || event.ctrlKey || event.metaKey) {return;}
  const moved = movedBy(event.key, guess.value);
  if (!moved) {return;}
  // The arrow keys scroll the page too.
  event.preventDefault();
  guess.value = moved;
  isPlaced.value = true;
};

const showTarget = async () => {
  phase.value = 'shown';
  await nextTick();
  focusBesideField(headline.value);
};

const showAnswer = () => {
  guess.value = words.value.answer;
  void showTarget();
};

const firstShots = computed(() => (phase.value === 'shown' && words.value.haveShotsMoved ? [] : words.value.shots));
const markerLabel = computed(() => markerLabelFor(guess.value));
const centerLabel = computed(() => centerLabelFor(guess.value));

const picture = computed(() => {
  if (phase.value === 'shown') {return words.value.after.pictureFor(guess.value);}
  return phase.value === 'waiting' ? words.value.before.picture : words.value.aiming.picture;
});

const status = computed(() => {
  if (phase.value === 'waiting') {return '';}
  if (phase.value === 'aiming') {return words.value.placeInWords(guess.value);}
  return words.value.after.statusFor(guess.value);
});
</script>

<template>
  <LessonPanel :lesson="lesson" class="target">
    <LessonHead :lesson="lesson" current="play" ground="light" class="target__head" />

    <div class="target__side" :class="{ 'target__side--shown': phase === 'shown' && !words.laterShots }">
      <!-- The marker is the control. A click on the field is a short way to move it. -->
      <div ref="field" class="target__field" :class="{ 'target__field--aiming': phase === 'aiming' }" @click="place">
        <svg :viewBox="`0 0 ${FIELD.width} ${FIELD.height}`" role="img" :aria-label="picture" class="target__drawing">
          <template v-if="phase === 'shown' || words.laterShots">
            <circle class="target__disc" :cx="CENTER.x" :cy="CENTER.y" r="410" />
            <g class="target__rings">
              <circle v-for="radius in RINGS" :key="radius" :cx="CENTER.x" :cy="CENTER.y" :r="radius" />
            </g>
            <path v-if="words.after.labels" class="target__line" d="M344 456L502 278" />
          </template>
          <template v-if="phase !== 'waiting'">
            <circle class="target__marker" :cx="guess.x" :cy="guess.y" :r="MARKER_RADIUS" />
            <circle
              v-for="(shot, index) in firstShots"
              :key="index"
              class="target__shot"
              :class="{ 'target__shot--pale': words.laterShots }"
              :cx="shot.x"
              :cy="shot.y"
              r="11"
              :style="{ animationDelay: `${index * 40}ms` }"
            />
          </template>
          <template v-if="phase === 'shown' && words.laterShots">
            <circle
              v-for="(shot, index) in words.laterShots"
              :key="index"
              class="target__shot target__shot--later"
              :cx="shot.x"
              :cy="shot.y"
              r="11"
              :style="{ animationDelay: `${index * 40}ms` }"
            />
          </template>
          <template v-if="phase === 'shown' && words.after.labels">
            <circle class="target__center" :cx="CENTER.x" :cy="CENTER.y" r="20" />
            <!-- The dark edge of one line would cover the line above it, so all of the edges come first. -->
            <g v-for="layer in ['edge', 'words']" :key="layer" :class="`target__labels target__labels--${layer}`">
              <text class="target__center-label" :x="centerLabel.x" :y="centerLabel.y" dy="0.32em" :text-anchor="centerLabel.anchor">{{ words.after.labels.center }}</text>
              <text class="target__marker-label" :x="markerLabel.x" :y="markerLabel.y" :text-anchor="markerLabel.anchor">
                <tspan :x="markerLabel.x" dy="-0.25em">{{ words.after.labels.marker[0] }}</tspan>
                <tspan :x="markerLabel.x" dy="1.2em">{{ words.after.labels.marker[1] }}</tspan>
              </text>
            </g>
          </template>
        </svg>
        <button
          v-if="phase === 'aiming'"
          ref="marker"
          type="button"
          class="target__handle"
          :aria-label="`${words.markerName}. The arrow keys move it.`"
          :style="{ left: `${(guess.x / FIELD.width) * 100}%`, top: `${(guess.y / FIELD.height) * 100}%` }"
          @keydown="move"
        />
      </div>
    </div>

    <div class="target__words">
      <p class="target__belief">“{{ lesson.bet.belief }}”</p>
      <template v-if="phase === 'waiting'">
        <h1 class="target__headline">{{ words.before.headline }}</h1>
        <p class="target__hint">{{ words.before.line }}</p>
        <AppButton class="target__fire panel-button" @click="fire">{{ words.before.button }}</AppButton>
      </template>
      <template v-else-if="phase === 'aiming'">
        <h1 class="target__headline">{{ words.aiming.headline }}</h1>
        <p class="target__hint">{{ words.aiming.line }}</p>
        <AppButton class="target__show panel-button" :disabled="!isPlaced" @click="showTarget">{{ words.aiming.button }}</AppButton>
      </template>
      <template v-else>
        <h1 ref="headline" tabindex="-1" class="target__headline stamp-in">{{ words.after.headline }}</h1>
        <p class="target__verdict">{{ words.after.verdictFor(guess) }}</p>
        <p v-if="words.after.reason" class="target__reason">{{ words.after.reason }}</p>
        <p class="target__study">{{ lesson.play.study }}</p>
        <AppButton class="target__next panel-button" @click="emit('next')">Use it on a real job</AppButton>
        <p class="target__note">{{ lesson.play.note }}</p>
      </template>
      <AppButton v-if="phase !== 'shown'" variant="text" class="target__skip panel-skip" @click="showAnswer">Show me the answer</AppButton>
      <p role="status" class="sr-only">{{ status }}</p>
    </div>
  </LessonPanel>
</template>

<style scoped>
.target {
  --panel-ring: var(--color-text-primary);

  background-color: var(--cover-light);
  color: var(--color-text-primary);
}

.target__head {
  padding: 24px 24px 20px;
}

/* The gray of the head is for a white ground. On this one it measures 3.72:1. */
.target__head :deep(.lesson-head__subject) {
  color: inherit;
}

/* Until the end this side is one plain color, because the target gives the answer away. */
.target__side {
  display: grid;
  place-items: center;
  overflow: hidden;
  background-color: var(--cover-base);
}

/* The ground turns light around the target, which is as dark as the ground was. */
.target__side--shown {
  background-color: var(--cover-light);
  transition: background-color 400ms var(--ease-out);
}

/* As tall as the screen leaves room for, so the drawing and the words show together. */
.target__field {
  position: relative;
  /* The sticky header does not cover it. */
  scroll-margin-top: 5.5rem;
  width: min(100%, max(18rem, calc((100dvh - 27rem) * 0.844)));
}

.target__field--aiming {
  cursor: crosshair;
}

/* The target is wider than the drawing, and the panel cuts it. */
.target__drawing {
  display: block;
  width: 100%;
  overflow: visible;
}

.target__disc {
  fill: var(--cover-base);
}

.target__rings {
  fill: none;
  stroke: var(--cover-mid);
  stroke-width: 22;
  transform-origin: 330px 470px;
  animation: target-grow 600ms var(--ease-out);
}

.target__line {
  fill: none;
  stroke: white;
  stroke-width: 4;
  stroke-dasharray: 4 14;
  stroke-linecap: round;
}

.target__center {
  fill: white;
}

.target__marker {
  fill: var(--cover-base);
  stroke: white;
  stroke-width: 4;
  stroke-dasharray: 10 8;
}

.target__shot {
  fill: var(--cover-highlight);
  stroke: var(--cover-base);
  stroke-width: 2.5;
  transform-box: fill-box;
  transform-origin: center;
  animation: target-land var(--duration-base) var(--ease-out) backwards;
}

/* They land as bright as the others, and then make room for the ten that come later. */
.target__shot--pale {
  opacity: 0.4;
  animation: target-land-and-fade 1200ms var(--ease-out) backwards;
}

.target__labels {
  fill: white;
  font-weight: 700;
}

/* The dark edge keeps the words readable on a ring, and past the edge of the target. */
.target__labels--edge {
  stroke: var(--cover-base);
  stroke-width: 22;
  stroke-linejoin: round;
}

.target__marker-label {
  font-size: 32px;
}

.target__center-label {
  font-size: 30px;
}

.target__handle {
  --panel-ring: white;

  position: absolute;
  width: 17.4%;
  aspect-ratio: 1;
  border-radius: var(--corner-full);
  cursor: crosshair;
  translate: -50% -50%;
}

.target__words {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  padding: 24px 24px 28px;
  text-wrap: pretty;
}

.target__headline {
  margin-top: 6px;
  font-size: 2.75rem;
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.045em;
  text-wrap: balance;
  transform-origin: left;
}

/* It takes the focus from a button that went away, and is no control. */
.target .target__headline:focus-visible {
  outline: none;
}

.target__hint {
  margin-top: 14px;
}

.target__verdict {
  margin-top: 18px;
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.35;
}

.target__reason,
.target__study {
  margin-top: 14px;
}

.target .panel-button {
  margin-top: 24px;
  background-color: var(--color-text-primary);
  color: white;
}

.target .panel-button:hover:not(:disabled) {
  background-color: var(--cover-base);
  color: white;
}

.target__skip {
  margin-top: 14px;
}

.target__note {
  margin-top: 20px;
  font-size: 1rem;
}

@keyframes target-land { from { opacity: 0; scale: 2.5; } }
@keyframes target-land-and-fade { from { opacity: 0; scale: 2.5; } 20%, 60% { opacity: 1; scale: 1; } }
@keyframes target-grow { from { scale: 0; } }

@media (min-width: 1024px) {
  .target {
    display: grid;
    grid-template-rows: auto 1fr;
    grid-template-columns: auto minmax(0, 1fr);
  }

  .target__side {
    grid-area: 1 / 1 / span 2;
  }

  .target__field {
    width: min(700px, 56vw, max(30rem, calc((100dvh - 8.5rem) * 0.844)));
  }

  .target__head {
    grid-area: 1 / 2;
    padding: 40px 36px 0;
  }

  .target__words {
    grid-area: 2 / 2;
    padding: 36px 36px 32px;
  }

  .target__belief {
    font-size: 1.375rem;
  }

  .target__headline {
    margin-top: 10px;
    font-size: clamp(3.25rem, 5.6vw, 4.875rem);
    letter-spacing: -0.05em;
  }

  .target__verdict {
    font-size: 1.5rem;
  }

  .target__marker-label {
    font-size: 24px;
  }

  .target__center-label {
    font-size: 22px;
  }

  .target__note {
    margin-top: auto;
    padding-top: 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .target__side--shown {
    transition: none;
  }

  .target__rings,
  .target__shot,
  .target__headline {
    animation: none;
  }
}
</style>
