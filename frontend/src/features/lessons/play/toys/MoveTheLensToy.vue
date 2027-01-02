<script setup lang="ts">
/**
QUIZ-1417. The toy of Reviewing AI-Generated Code. The player has five looks at a file whose
three flags all miss the bug, and then at a file with no flags. docs/design/lessons.md.
move-the-lens.ts has the words of each lesson that plays it.
*/
import { computed, nextTick, ref } from 'vue';
import AppButton from '../../../../components/AppButton.vue';
import type { PlayedLessonView } from '../../lesson-types';
import LessonHead from '../LessonHead.vue';
import LessonPanel from '../LessonPanel.vue';
import { bugLineOf, endOf, flaggedLinesOf, LENSES, lookAt, LOOKS } from './move-the-lens';

// The panel has no white side, so it shows the belief with no bet.
const { lesson } = defineProps<{ lesson: PlayedLessonView; bet?: number }>();
const emit = defineEmits<{ next: [] }>();

const isSecondFile = ref(false);
const lens = computed(() => LENSES[lesson.id]!);
const file = computed(() => (isSecondFile.value ? lens.value.second : lens.value.first));
const looked = ref<number[]>([]);
// The line under the magnifying glass. 0 is none, before the first look.
const openLine = ref(0);
const isOver = ref(false);

const isPointMade = computed(() => isOver.value || isSecondFile.value);

const headline = computed(() => (isOver.value ? endOf(file.value, looked.value).headline : file.value.question));
const lead = computed(() => (isOver.value ? endOf(file.value, looked.value).reason : file.value.lead));
const looksLeft = computed(() => {
  const left = LOOKS - looked.value.length;
  return `${left} ${left === 1 ? 'look' : 'looks'} left`;
});
const inTheGlass = computed(() =>
  openLine.value === 0 ? 'You have five looks. Press a line to use one.' : lookAt(file.value, openLine.value));
const missedLine = computed(() => {
  const bugLine = bugLineOf(file.value);
  return isOver.value && !looked.value.includes(bugLine) ? file.value.lines[bugLine - 1]!.text : undefined;
});
const isBugOpen = computed(() => openLine.value === bugLineOf(file.value));
const status = computed(() => {
  if (openLine.value === 0) {return '';}
  const hasPeriod = /[.?!]”?$/.test(inTheGlass.value);
  const result = `Line ${openLine.value}: ${inTheGlass.value}${hasPeriod ? '' : '.'}`;
  return isOver.value ? result : `${result} ${looksLeft.value}.`;
});

const headlineElement = ref<HTMLElement>();
const fileElement = ref<HTMLElement>();

const end = async () => {
  isOver.value = true;
  openLine.value = bugLineOf(file.value);
  await nextTick();
  headlineElement.value?.focus();
};

const look = (lineNumber: number) => {
  openLine.value = lineNumber;
  if (looked.value.includes(lineNumber)) {return;}
  looked.value.push(lineNumber);
  if (looked.value.length === LOOKS) {void end();}
};

const showAnswer = () => {
  // Looks at the flags on top of the player's own could be more than five.
  if (looked.value.length === 0) {looked.value = flaggedLinesOf(file.value);}
  void end();
};

const openSecondFile = async () => {
  isSecondFile.value = true;
  looked.value = [];
  openLine.value = 0;
  isOver.value = false;
  await nextTick();
  fileElement.value?.focus();
};
</script>

<template>
  <LessonPanel :lesson="lesson" class="lens">
    <LessonHead :lesson="lesson" current="play" class="lens__head" />

    <div ref="fileElement" class="lens__file" role="group" tabindex="-1" :aria-label="file.name" aria-describedby="lens-lead">
      <div class="lens__lines">
        <button
          v-for="(line, index) in file.lines"
          :key="`${index} ${line.text}`"
          type="button"
          class="lens__line"
          :class="{ 'lens__line--flagged': line.flag, 'lens__line--open': openLine === index + 1 }"
          :style="{ '--line': index + 1 }"
          :disabled="isOver"
          @click="look(index + 1)"
        >
          <span class="lens__number">{{ index + 1 }}</span>
          <span class="lens__bar" :lang="line.lang">{{ line.text }}</span>
          <span v-if="line.flag || looked.includes(index + 1)" class="lens__marks">
            <span v-if="line.flag" class="lens__flag"><span class="sr-only">Flagged: </span>{{ line.flag }}</span>
            <span v-if="looked.includes(index + 1)" class="lens__looked">You looked here</span>
          </span>
        </button>
        <!-- The status line says the same in words. -->
        <div class="lens__glass" :class="{ 'lens__glass--end': isOver }" :style="{ '--line': openLine }" aria-hidden="true">
          <p class="lens__found" :class="{ 'lens__found--bug': isBugOpen }">{{ inTheGlass }}</p>
        </div>
      </div>
    </div>

    <div class="lens__words">
      <p class="lens__belief">“{{ lesson.bet.belief }}”</p>
      <h1 ref="headlineElement" tabindex="-1" class="lens__headline" :class="{ 'stamp-in': isOver }">{{ headline }}</h1>
      <!-- On a phone the line itself can be far above the screen. The status line says the same in words. -->
      <div v-if="missedLine" class="lens__missed" aria-hidden="true">
        <span class="lens__bar">{{ missedLine }}</span>
        <p class="lens__found lens__found--bug">{{ inTheGlass }}</p>
      </div>
      <p id="lens-lead" class="lens__lead">{{ lead }}</p>
      <p v-if="!isOver" class="lens__looks tabular-nums">{{ looksLeft }}</p>
      <p v-if="isPointMade" class="lens__study">{{ lesson.play.study }}</p>
      <div class="lens__buttons">
        <AppButton v-if="!isOver" class="panel-button" :disabled="looked.length === 0" @click="end">{{ file.endButton }}</AppButton>
        <AppButton v-else-if="!isSecondFile" class="panel-button" @click="openSecondFile">{{ lens.secondButton }}</AppButton>
        <AppButton
          v-if="isPointMade"
          class="panel-button"
          :class="{ 'panel-button--outlined': !isOver || !isSecondFile }"
          @click="emit('next')"
        >
          Use it on a real job
        </AppButton>
      </div>
      <AppButton v-if="!isPointMade" variant="text" class="panel-skip" @click="showAnswer">Show me the answer</AppButton>
      <p v-if="isPointMade" class="lens__note">{{ lesson.play.note }}</p>
      <p class="sr-only" role="status">{{ status }}</p>
    </div>
  </LessonPanel>
</template>

<style scoped>
.lens {
  --row: 3rem;

  gap: 24px;
  padding: 24px 24px 28px;
}

.lens__file {
  container-type: inline-size;
}

.lens__file:focus-visible {
  outline-offset: 0;
}

/* Each line has an even row. The glass takes the odd row under its line. */
.lens__lines {
  position: relative;
  display: grid;
}

.lens__line {
  grid-row: calc(var(--line) * 2);
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: var(--row);
  text-align: left;
  cursor: pointer;
}

.lens__line:disabled {
  cursor: default;
}

.lens__line:focus-visible {
  outline-offset: -2px;
}

.lens__number {
  flex: none;
  width: 1.75rem;
  color: var(--cover-light);
  font-weight: 500;
  text-align: right;
}

.lens__line--flagged .lens__number {
  font-weight: 700;
}

.lens__line--open .lens__number {
  color: white;
  font-weight: 700;
}

.lens__bar {
  padding: 2px 8px;
  background-color: var(--cover-mid);
  font-size: 1rem;
}

.lens__line--flagged .lens__bar {
  background-color: var(--cover-light);
  color: var(--color-text-primary);
}

/* A tap leaves a hover behind on a touch screen. */
@media (hover: hover) {
  .lens__line:hover:not(:disabled) .lens__bar {
    box-shadow: 0 0 0 2px white;
  }
}

.lens__marks {
  display: grid;
  font-size: 1rem;
  line-height: 1.25;
}

.lens__flag {
  font-weight: 700;
}

.lens__looked {
  color: var(--cover-light);
  font-size: 0.875rem;
}

.lens__glass {
  grid-row: calc(var(--line) * 2 + 1);
  margin: 2px 0 8px 38px;
  border: 2px solid var(--cover-light);
}

.lens__found {
  padding: 8px 12px;
  font-weight: 600;
  line-height: 1.35;
  text-wrap: balance;
}

.lens__found--bug {
  background-color: var(--cover-highlight);
  color: var(--color-text-primary);
  font-weight: 700;
}

.lens__belief {
  margin-bottom: 6px;
}

.lens__headline {
  font-size: 2.75rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.lens__missed {
  margin-top: 16px;
}

.lens__missed .lens__found {
  margin-top: 8px;
}

.lens__lead {
  margin-top: 16px;
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.35;
  text-wrap: balance;
}

.lens__looks,
.lens__study {
  margin-top: 14px;
}

.lens__study {
  text-wrap: pretty;
}

.lens__looks {
  color: var(--cover-light);
}

.lens__buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}

.panel-skip {
  margin-top: 14px;
}

.lens__note {
  margin-top: 20px;
  color: var(--cover-light);
  font-size: 1rem;
}

/* The focus scrolls these into view: the file clear of the site header, and the verdict with the bug above it. */
@media (max-width: 1023px) {
  .lens__file {
    scroll-margin-top: 7rem;
  }

  .lens__headline {
    scroll-margin-top: 24rem;
  }
}

@media (min-width: 1024px) {
  /* Not `lg:hidden`: that counts in rem, and with a large font it starts later than this layout. */
  .lens__missed {
    display: none;
  }

  .lens {
    --row: clamp(3rem, calc((100dvh - 13rem) / 14), 3.5rem);

    display: grid;
    grid-template: 'head file' auto 'words file' 1fr / 480px 1fr;
    gap: 0;
    padding: 0;
  }

  .lens__head {
    grid-area: head;
    padding: 36px 16px 0 48px;
  }

  .lens__file {
    grid-area: file;
    margin: 36px 12px 36px 0;
  }

  .lens__words {
    grid-area: words;
    display: flex;
    flex-direction: column;
    padding: 28px 16px 28px 48px;
  }

  .lens__belief {
    margin-bottom: 10px;
    font-size: 1.25rem;
  }

  .lens__headline {
    font-size: 4.5rem;
    line-height: 0.98;
    letter-spacing: -0.05em;
  }

  .lens__lead {
    margin-top: 16px;
    font-size: 1.375rem;
  }

  .lens__buttons {
    margin-top: 20px;
  }

  .lens__note {
    margin-top: auto;
    padding-top: 16px;
  }
}

/* The glass is round only where it fits beside the flags. */
@container (min-width: 44rem) {
  .lens__line {
    justify-self: start;
    min-width: 380px;
  }

  .lens__bar {
    padding: 4px 10px;
    font-size: 1.0625rem;
    line-height: 1.4;
  }

  .lens__glass {
    --size: 240px;
    --zoom: 1;
    --half: calc(var(--size) * var(--zoom) / 2);
    --center: clamp(var(--half), calc((var(--line) - 0.5) * var(--row)), calc(var(--row) * 14 - var(--half) - 20px));

    position: absolute;
    top: 0;
    left: calc(100cqw - 251px);
    grid-row: auto;
    display: grid;
    place-items: center;
    width: var(--size);
    height: var(--size);
    margin: 0;
    border: 16px solid var(--cover-light);
    border-radius: var(--corner-full);
    background-color: var(--cover-base);
    pointer-events: none;
    translate: var(--aside, 0) calc(var(--center) - var(--size) / 2);
    scale: var(--zoom);
    transition: translate var(--duration-base) var(--ease-out), scale var(--duration-base) var(--ease-out);
  }

  /* The handle. */
  .lens__glass::after {
    content: '';
    position: absolute;
    top: calc(50% - 12px);
    left: 50%;
    width: calc(var(--size) / 2 + 51px);
    height: 24px;
    background: linear-gradient(to right, transparent calc(var(--size) / 2 - 8px), var(--cover-light) 0);
    transform: rotate(45deg);
    transform-origin: 0 50%;
  }

  /* At the end it comes closer. Any more would cover "You looked here" beside a long line. */
  .lens__glass--end {
    --zoom: 1.05;
    --aside: -4px;
  }

  .lens__found {
    max-width: 190px;
    font-size: 1.0625rem;
    text-align: center;
  }

  .lens__found--bug {
    max-width: none;
    width: 208px;
    padding: 18px 4px;
  }
}
</style>
