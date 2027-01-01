<script setup lang="ts">
/**
QUIZ-1408. The toy with one dial, seven words and 20 draws. Its words and numbers stand in
temperature.ts, by the id of the lesson. In "What temperature changes" the dial is the
temperature, in "Does it know your library?" the pages that mention a library (QUIZ-1438), and in
"You are an expert" the role (QUIZ-1447).
*/
import { computed, nextTick, ref, useId, useTemplateRef } from 'vue';
import AppButton from '../../../../components/AppButton.vue';
import type { PlayedLessonView } from '../../lesson-types';
import BeliefStrip from '../BeliefStrip.vue';
import LessonHead from '../LessonHead.vue';
import LessonPanel from '../LessonPanel.vue';
import { addRun, chancesIn, countOf, DRAWS, drawTypicalWords, numberText, temperatureToyFor, type Run } from './temperature';

const { lesson, bet } = defineProps<{ lesson: PlayedLessonView; bet?: number }>();
const emit = defineEmits<{ next: [] }>();

const toy = computed(() => temperatureToyFor(lesson.id));
const sliderId = useId();
const headline = useTemplateRef<HTMLElement>('headline');
// The hint, and later the verdict. Only one of them is on the page.
const outcome = useTemplateRef<HTMLElement>('outcome');

// Where the slider stands. A toy turns it into a temperature.
const position = ref(toy.value.dial.start);
const temperature = computed(() => toy.value.dial.temperatureAt(position.value));
const setting = computed(() => toy.value.settingOf(temperature.value));
const runs = ref<Run[]>([]);
const runNumber = ref(0);
// Once true it stays true, whatever the player runs next.
const broken = ref(false);
const announcement = ref('');

const bars = computed(() => {
  const chances = chancesIn(toy.value, temperature.value);
  const highest = Math.max(...chances);
  return toy.value.words.map((word, index) => {
    const chance = chances[index]!;
    return { word, percent: `${Math.round(chance * 100)}%`, height: chance / highest };
  });
});
const barsLabel = computed(() => {
  const chances = bars.value.map(bar => `${bar.word} ${bar.percent}`).join(', ');
  return `${toy.value.barsLabel(setting.value)}: ${chances}`;
});

const lastRun = computed(() => {
  const [latest] = runs.value.slice(-1);
  return latest;
});
const lastWord = computed(() => lastRun.value?.words[DRAWS - 1] ?? '…');
const topCount = (run: Run) => countOf(toy.value.topWord, run);
const rows = computed(() => {
  const { dial, settingOf, otherResult } = toy.value;
  // The rows stand in the order of the dial, and that of the pages runs from hot to cold.
  const direction = Math.sign(dial.temperatureAt(dial.max) - dial.temperatureAt(dial.min));
  const sortedRuns = [...runs.value];
  sortedRuns.sort((first, second) => direction * (first.temperature - second.temperature));
  return sortedRuns.map(run => ({ setting: settingOf(run.temperature), top: topCount(run), other: otherResult(run.temperature) }));
});

const resultText = (run: Run) => {
  const { settingOf, otherResult, resultText: textOf } = toy.value;
  return textOf(settingOf(run.temperature), topCount(run), otherResult(run.temperature));
};

const runIt = () => {
  const run = { temperature: temperature.value, words: drawTypicalWords(toy.value, temperature.value, Math.random) };
  runs.value = addRun(runs.value, run);
  runNumber.value++;
  const breaksNow = !broken.value && toy.value.isBroken(runs.value);
  broken.value ||= breaksNow;
  announcement.value = breaksNow ? `${resultText(run)} ${toy.value.verdict.join(' ')}` : resultText(run);
};

/**
On a phone the results stand below the screen, so a run brings them in. A run after the
verdict does not, because the player is only playing on.
*/
const runAndShow = () => {
  const isPlayingOn = broken.value;
  runIt();
  if (isPlayingOn) {return;}
  void nextTick(() => outcome.value?.scrollIntoView?.({ block: 'nearest' }));
};

const showAnswer = () => {
  for (const value of toy.value.answer) {
    position.value = value;
    runIt();
  }
  // The button goes away, so the focus moves to the verdict.
  void nextTick(() => headline.value?.focus());
};
</script>

<template>
  <LessonPanel :lesson="lesson" class="lesson-panel--split">
    <div class="lesson-panel__side toy-side">
      <LessonHead :lesson="lesson" current="play" large />
      <p class="toy-sentence" :class="{ 'toy-sentence--long': toy.hasOwnLines }">{{ toy.sentence }} <span class="toy-sentence__word">{{ lastWord }}</span></p>
      <div class="toy-bars" :class="{ 'toy-bars--lying': toy.hasLongWords }" role="img" :aria-label="barsLabel">
        <div v-for="bar in bars" :key="bar.word" class="toy-bar">
          <p class="toy-bar__percent">{{ bar.percent }}</p>
          <div class="toy-bar__fill" :class="{ 'toy-bar__fill--top': bar.word === toy.topWord }" :style="{ '--height': bar.height }" />
          <p class="toy-bar__word">{{ bar.word }}</p>
        </div>
      </div>
      <div class="toy-dial" :class="{ 'toy-dial--long': toy.hasOwnLines }">
        <label :for="sliderId">{{ toy.dial.label }}</label>
        <!-- The slider says its own value. -->
        <span class="toy-dial__value" aria-hidden="true">{{ setting }}</span>
      </div>
      <input :id="sliderId" v-model.number="position" type="range" :min="toy.dial.min" :max="toy.dial.max" :step="toy.dial.step" :aria-valuetext="toy.dial.spoken?.(setting)" class="toy-slider" />
      <div class="toy-actions">
        <!-- Outlined once the way on shows, so the screen keeps one filled button. -->
        <AppButton class="toy-run panel-button" :class="{ 'panel-button--outlined': broken }" @click="runAndShow">{{ toy.button }}</AppButton>
        <AppButton v-if="!broken" variant="text" class="toy-skip panel-skip" @click="showAnswer">Show me the answer</AppButton>
      </div>
      <!-- The key draws the list anew, so its words appear one by one after each run. -->
      <ul v-if="lastRun" :key="runNumber" class="toy-words" :aria-label="toy.wordsLabel">
        <li v-for="(word, index) in lastRun.words" :key="index" class="toy-word" :class="{ 'toy-word--top': word === toy.topWord }" :style="{ '--index': index }">{{ word }}</li>
      </ul>
      <!-- The key makes a screen reader say a result that is the same as the one before it. -->
      <p class="sr-only" role="status"><span :key="runNumber">{{ announcement }}</span></p>
    </div>

    <div class="lesson-panel__paper toy-paper">
      <BeliefStrip :belief="lesson.bet.belief" :bet="bet" />
      <h1 ref="headline" tabindex="-1" class="toy-headline">
        <template v-if="broken"><span class="toy-headline__line">{{ toy.verdict[0] }}</span> <span class="toy-headline__line">{{ toy.verdict[1] }}</span></template>
        <template v-else>{{ toy.order.headline }}</template>
      </h1>
      <p v-if="broken && toy.verdictLine" class="toy-order toy-order--verdict">{{ toy.verdictLine }}</p>
      <p v-if="!lastRun" class="toy-order">{{ toy.order.text }}</p>
      <table v-else class="toy-table" :class="{ 'toy-table--tight': toy.columns.isTight }">
        <thead>
          <tr>
            <th scope="col">{{ toy.columns.setting }}</th>
            <th scope="col">{{ toy.columns.top }}</th>
            <th scope="col">{{ toy.columns.other.start }} <span v-if="toy.columns.other.wide" class="toy-table__wide">{{ `${toy.columns.other.wide} ` }}</span>{{ toy.columns.other.end }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.setting" class="toy-row">
            <th scope="row">{{ row.setting }}</th>
            <td>
              <div class="toy-result">
                <span class="toy-meter" aria-hidden="true"><span class="toy-meter__fill toy-meter__fill--top" :style="{ width: `${row.top / DRAWS * 100}%` }" /></span>
                {{ row.top }} of {{ DRAWS }}
              </div>
            </td>
            <td>
              <div class="toy-result">
                <span class="toy-meter" aria-hidden="true"><span class="toy-meter__fill" :style="{ width: `${row.other / (toy.longest ?? DRAWS) * 100}%` }" /></span>
                {{ toy.longest ? numberText(row.other) : `${row.other} of ${DRAWS}` }}
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-if="lastRun && !broken" ref="outcome" class="toy-hint">{{ toy.hint(toy.settingOf(lastRun.temperature), runs) }}</p>
      <template v-if="broken">
        <div ref="outcome" class="toy-verdict">
          <p class="toy-verdict__word stamp-in">False.</p>
          <p class="toy-verdict__study">{{ lesson.play.study }}</p>
        </div>
        <div class="toy-way-on">
          <AppButton class="toy-next panel-button" @click="emit('next')">Use it on a real job</AppButton>
          <p class="toy-note">{{ lesson.play.note }}</p>
        </div>
      </template>
    </div>
  </LessonPanel>
</template>

<style scoped>
.toy-sentence {
  margin-top: 22px;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.toy-sentence__word {
  color: var(--cover-highlight);
}

/* A long name has its own line from the start, so nothing under it moves with the first run. */
.toy-sentence--long .toy-sentence__word {
  display: block;
}

.toy-bars {
  --tallest: 120px;

  display: flex;
  align-items: flex-end;
  gap: clamp(4px, 2.5vw, 10px);
  min-height: 180px;
  margin-top: 14px;
  font-size: 0.8125rem;
  text-align: center;
}

.toy-bar {
  flex: 1;
  min-width: 0;
}

.toy-bar__fill {
  height: calc(var(--height) * var(--tallest));
  border-radius: 5px 5px 0 0;
  background-color: var(--cover-light);
}

.toy-bar__fill--top {
  background-color: var(--cover-highlight);
}

.toy-bar__word {
  margin-top: 6px;
  color: var(--cover-light);
}

/* Each bar is a row with its word before it and its percent after it. The words have room for
   13 characters, and the `em` grows with the text. */
.toy-bars.toy-bars--lying {
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  min-height: 0;
}

.toy-bars--lying .toy-bar {
  display: grid;
  flex: none;
  grid-template-columns: 8em minmax(0, 1fr) 2.75em;
  align-items: center;
  gap: 10px;
}

.toy-bars--lying .toy-bar__fill {
  order: 1;
  width: calc(var(--height) * 100%);
  height: 18px;
  border-radius: 0 5px 5px 0;
}

.toy-bars--lying .toy-bar__percent {
  order: 2;
  text-align: right;
}

.toy-bars--lying .toy-bar__word {
  margin-top: 0;
  text-align: left;
}

.toy-dial {
  display: flex;
  gap: 16px;
  justify-content: space-between;
  align-items: baseline;
  margin-top: 26px;
  font-weight: 600;
}

/* A long label and a wide value don't always fit on one line of a phone, so there the value
   always has its own. The slider would move under the finger if it wrapped halfway. */
.toy-dial--long {
  flex-direction: column;
  gap: 0;
}

.toy-dial__value {
  font-size: 1.75rem;
  font-weight: 700;
}

.toy-slider {
  display: block;
  width: 100%;
  height: 44px;
  margin: 4px 0 0;
  accent-color: var(--cover-highlight);
  cursor: pointer;
}

.toy-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 24px;
  margin-top: 8px;
}

.toy-actions .toy-skip {
  align-self: center;
}

.toy-words {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 16px;
}

.toy-word {
  padding: 1px 10px;
  border-radius: var(--corner-full);
  background-color: var(--cover-mid);
  font-size: 0.875rem;
  font-weight: 600;
  animation: fade-in var(--duration-base) var(--ease-out) calc(var(--index) * 40ms) backwards;
}

.toy-word--top {
  background-color: var(--cover-highlight);
  color: var(--color-text-primary);
}

/* The size of this column decides if the meters fit, and not the size of the screen:
   beside 500 px of color it is narrow on a small computer too. The table with its meters
   is up to 596 px wide, and `rem` keeps them away when the text is larger. */
.toy-paper {
  container-type: inline-size;
}

.toy-headline {
  margin: 24px 0 16px;
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.03em;
  text-wrap: balance;
}

/* It takes the focus only to be read out, and is no control. */
.toy-headline:focus-visible {
  outline: none;
}

.toy-headline__line {
  display: block;
}

.toy-order {
  max-width: 30em;
}

.toy-order--verdict {
  margin-bottom: 16px;
}

.toy-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.toy-table thead {
  color: var(--color-text-secondary);
  font-size: 0.9375rem;
}

.toy-table thead th {
  font-weight: 500;
}

.toy-table__wide,
.toy-meter {
  display: none;
}

.toy-row {
  border-top: 1px solid var(--color-border);
}

.toy-row th {
  padding: 10px 0;
  font-size: 1.25rem;
  font-weight: 700;
}

.toy-result {
  display: flex;
  align-items: center;
  gap: 14px;
  font-weight: 700;
}

.toy-hint {
  margin-top: 20px;
  font-weight: 600;
}

/* A run scrolls to these on a phone, and the way on shows its top edge under the verdict. */
.toy-hint,
.toy-verdict {
  scroll-margin-bottom: 40px;
}

.toy-verdict {
  margin: 22px 0;
  padding: 22px 24px;
  border-radius: var(--corner-xl);
  background-color: var(--cover-light);
}

.toy-verdict__word {
  margin-bottom: 12px;
  font-size: 3.5rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.05em;
}

.toy-way-on {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 24px;
}

.toy-note {
  color: var(--color-text-secondary);
  font-size: 0.9375rem;
}

@container (min-width: 37rem) {
  .toy-headline {
    margin-bottom: 24px;
    font-size: 2.75rem;
    line-height: 1.08;
  }

  .toy-table {
    width: auto;
  }

  .toy-table thead {
    font-size: inherit;
  }

  .toy-table thead th {
    padding-bottom: 10px;
  }

  .toy-table :is(th, td):not(:last-child) {
    padding-right: 32px;
  }

  .toy-table--tight :is(th, td):not(:last-child) {
    padding-right: 18px;
  }

  .toy-table__wide {
    display: inline;
  }

  .toy-row {
    border: none;
  }

  .toy-row th {
    padding-block: 9px;
    font-size: 1.5rem;
  }

  .toy-result {
    white-space: nowrap;
  }

  .toy-meter {
    display: block;
    flex: none;
    width: 130px;
    height: 18px;
    overflow: hidden;
    border-radius: 5px;
    background-color: color-mix(in srgb, var(--color-border) 50%, var(--color-bg));
  }

  .toy-meter__fill {
    display: block;
    height: 100%;
    border-radius: 5px;
    background-color: var(--cover-base);
  }

  .toy-meter__fill--top {
    background-color: var(--cover-highlight);
  }

  .toy-verdict {
    display: flex;
    align-items: center;
    gap: 30px;
    margin: 34px 0 30px;
    padding: 26px 30px;
  }

  .toy-verdict__word {
    margin-bottom: 0;
    font-size: 4.25rem;
  }
}

@media (min-width: 1024px) {
  .toy-side {
    padding-bottom: 40px;
  }

  .toy-sentence {
    margin-top: 34px;
    font-size: 1.75rem;
  }

  .toy-bars {
    --tallest: 190px;

    min-height: 250px;
    font-size: 0.9375rem;
  }

  .toy-dial--long {
    flex-direction: row;
    gap: 16px;
  }

  .toy-words {
    gap: 8px;
    margin-top: 20px;
  }

  .toy-word {
    padding: 2px 12px;
    font-size: 0.9375rem;
  }

  .toy-headline {
    margin-top: 40px;
  }

  .toy-order,
  .toy-hint {
    font-size: 1.25rem;
  }

  .toy-hint {
    margin-top: 28px;
  }

  .toy-note {
    font-size: 1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .toy-word,
  .toy-verdict__word {
    animation: none;
  }
}
</style>
