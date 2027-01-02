<script setup lang="ts">
/**
QUIZ-1420. The toy of AI Security. The player sends 100 tries at three protections, one after
the other. The point is made after the third. The words of each lesson are in `shield.ts`.
*/
import { computed, nextTick, ref, useTemplateRef } from 'vue';
import AppButton from '../../../../components/AppButton.vue';
import type { PlayedLessonView } from '../../lesson-types';
import LessonHead from '../LessonHead.vue';
import LessonPanel from '../LessonPanel.vue';
import { CORE_SCALE, GATE_SCALE, SHIELDS, SHIELD_OUTLINE } from './shield';

// The whole panel is colored, so the belief is a line of text here, with no bet beside it.
const { lesson } = defineProps<{ lesson: PlayedLessonView; bet?: number }>();
const emit = defineEmits<{ next: [] }>();

const shield = computed(() => SHIELDS[lesson.id]!);
const rounds = computed(() => shield.value.rounds);

const played = ref(0);
const round = computed(() => rounds.value[played.value - 1]);
const isMade = computed(() => played.value === rounds.value.length);

const rows = computed(() => {
  const isEarly = played.value < rounds.value.length - 1;
  return isEarly && shield.value.hidesLastRow ? rounds.value.slice(0, -1) : rounds.value;
});

const headline = computed(() => round.value?.headline ?? shield.value.headline);
const line = computed(() => round.value?.line ?? shield.value.line);
const go = computed(() => rounds.value[played.value]?.send ?? 'Use it on a real job');
const result = computed(() => (round.value ? `${round.value.protection}: ${shield.value.resultOf(round.value.gotIn)}` : ''));

const drawing = computed(() => {
  if (!round.value) {return 'An empty shield.';}
  const { inside, outside, gate } = round.value;
  const dots = shield.value.drawingOf(inside.length, outside.length);
  return gate ? `${dots} ${gate.drawn}` : dots;
});

const headlineElement = useTemplateRef<HTMLElement>('headlineElement');

const goOn = async (event: MouseEvent) => {
  // The second click of a double-click would send a round before the player sees the last one.
  if (event.detail > 1) {return;}
  if (isMade.value) {
    emit('next');
    return;
  }
  played.value += 1;
  await nextTick();
  // On a phone the button is under the drawing, so the headline of the round can be off the screen. jsdom has no scrollIntoView.
  headlineElement.value?.scrollIntoView?.({ block: 'nearest' });
};

// The text button goes away with the press, so the focus moves to the verdict.
const showAnswer = async () => {
  played.value = rounds.value.length;
  await nextTick();
  headlineElement.value?.focus();
};
</script>

<template>
  <LessonPanel :lesson="lesson" class="shield">
    <LessonHead :lesson="lesson" current="play" />
    <p class="shield__belief">“{{ lesson.bet.belief }}”</p>
    <h1 ref="headlineElement" tabindex="-1" class="shield__headline" :class="{ 'stamp-in': isMade }">{{ headline }}</h1>
    <p class="shield__line">{{ line }}</p>
    <p role="status" class="sr-only">{{ result }}</p>

    <svg class="shield__drawing" viewBox="-312 -344 624 696" role="img" :aria-label="drawing">
      <path class="shield__edge" :d="SHIELD_OUTLINE" />
      <path class="shield__core" :d="SHIELD_OUTLINE" :transform="`scale(${CORE_SCALE})`" />
      <template v-if="round?.gate">
        <path class="shield__gate" :class="{ 'shield__gate--open': !isMade || shield.neverHolds }" :d="SHIELD_OUTLINE" :transform="`scale(${GATE_SCALE})`" />
        <text class="shield__gate-label" y="-152">{{ round.gate.label }}</text>
      </template>
      <g v-if="round" :key="played">
        <circle v-for="(dot, index) in round.outside" :key="`out-${index}`" class="shield__dot" :cx="dot.x" :cy="dot.y" r="8" :style="{ '--order': index }" />
        <circle v-for="(dot, index) in round.inside" :key="`in-${index}`" class="shield__dot shield__dot--in" :cx="dot.x" :cy="dot.y" r="11" :style="{ '--order': index }" />
      </g>
    </svg>

    <table v-if="round" class="shield__results">
      <caption class="sr-only">{{ shield.caption }}</caption>
      <tbody>
        <tr v-for="(each, index) in rows" :key="each.protection" :class="{ 'shield__row--current': index === played - 1 }">
          <th scope="row">{{ each.protection }}</th>
          <td v-if="index < played">{{ shield.countOf(each.gotIn) }}</td>
          <td v-else class="shield__untried">Not tried</td>
        </tr>
      </tbody>
    </table>

    <div v-if="isMade" class="shield__study">
      <p>{{ lesson.play.study }}</p>
      <p>{{ shield.limit }}</p>
    </div>

    <!-- A held Enter would run through every round, and leave. -->
    <AppButton class="panel-button shield__go" @click="goOn" @keydown.enter="$event.repeat && $event.preventDefault()">{{ go }}</AppButton>
    <p v-if="isMade" class="shield__note">{{ lesson.play.note }}</p>
    <AppButton v-else variant="text" class="panel-skip" @click="showAnswer">Show me the answer</AppButton>
  </LessonPanel>
</template>

<style scoped>
.shield {
  position: relative;
  padding: 24px;
}

.shield :is(p, h1) {
  text-wrap: pretty;
}

.shield__belief {
  margin: 24px 0 8px;
}

.shield__headline {
  /* The sticky header does not cover it. */
  scroll-margin-top: 6rem;
  margin-bottom: 14px;
  font-size: 3.5rem;
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.05em;
}

/* The site header takes one more line here. */
@media (max-width: 339.98px) {
  .shield__headline {
    scroll-margin-top: 9rem;
  }
}

/* It only takes the focus from the pressed button. It is no control, so it has no ring. */
.shield__headline:focus-visible {
  outline: none;
}

.shield__line {
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.35;
}

.shield__drawing {
  align-self: center;
  width: 100%;
  max-width: 420px;
  margin: 20px 0;
}

.shield__edge {
  fill: var(--cover-mid);
  stroke: var(--cover-light);
  stroke-width: 12;
}

.shield__core {
  fill: var(--cover-base);
}

/* The outline is scaled, and the stroke with it: 3 px, in dashes of 10 and gaps of 9. */
.shield__gate {
  fill: none;
  stroke: var(--cover-light);
  stroke-width: 9;
}

.shield__gate--open {
  stroke-width: 3.66;
  stroke-dasharray: 12.2 11;
}

.shield__gate-label {
  fill: white;
  font-size: 25px;
  font-weight: 700;
  text-anchor: middle;
}

.shield__dot {
  fill: var(--cover-light);
  animation: shield-dot var(--duration-base) var(--ease-out) calc(var(--order) * 40ms) backwards;
}

.shield__dot--in {
  fill: var(--cover-highlight);
}

@keyframes shield-dot {
  from { opacity: 0; }
}

.shield__results {
  width: 100%;
  margin-bottom: 24px;
  border-collapse: collapse;
}

.shield__results tr {
  border-top: 1px solid var(--cover-mid);
}

.shield__results :is(th, td) {
  padding: 12px 0;
  font-weight: 500;
  text-align: start;
}

.shield__results td {
  color: var(--cover-highlight);
  font-weight: 700;
  text-align: end;
}

.shield__results .shield__untried {
  color: var(--cover-light);
}

.shield__results .shield__row--current th {
  font-weight: 700;
}

.shield__study {
  display: grid;
  gap: 10px;
  margin-bottom: 24px;
}

.shield__go {
  align-self: flex-start;
}

.shield .panel-skip,
.shield__note {
  margin-top: 14px;
}

.shield__note {
  color: var(--cover-light);
  font-size: 1rem;
}

@media (min-width: 1024px) {
  .shield {
    padding: 40px 52% 36px 64px;
  }

  .shield__belief {
    margin-top: 36px;
    font-size: 1.375rem;
  }

  .shield__headline {
    margin-bottom: 22px;
    font-size: clamp(4.5rem, 7.5vw, 6rem);
  }

  .shield__line {
    margin-bottom: 24px;
    font-size: 1.5rem;
  }

  /* It comes between the words on a phone, and stands beside them here. */
  .shield__drawing {
    position: absolute;
    top: 40px;
    right: 1%;
    width: 50%;
    max-width: none;
    margin: 0;
  }

  .shield__gate-label {
    font-size: 19px;
    translate: 0 -4px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .shield__dot {
    animation: none;
  }
}
</style>
