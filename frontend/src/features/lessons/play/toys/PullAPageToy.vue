<script setup lang="ts">
/**
QUIZ-1415. Seven pages that a bot reads, as the spines of books. The player pulls out one page at
a time until the bot gets the answer right. The words of each lesson are in `pull-a-page.ts`.
*/
import { computed, nextTick, ref, useTemplateRef } from 'vue';
import AppButton from '../../../../components/AppButton.vue';
import type { PlayedLessonView } from '../../lesson-types';
import { BET_ANSWERS } from '../lesson-bet';
import LessonHead from '../LessonHead.vue';
import LessonPanel from '../LessonPanel.vue';
import { PULL_A_PAGE, answerWith } from './pull-a-page';

const { lesson, bet } = defineProps<{ lesson: PlayedLessonView; bet?: number }>();
const emit = defineEmits<{ next: [] }>();

const toy = computed(() => PULL_A_PAGE[lesson.id]!);
const betAnswer = computed(() => (bet === undefined ? undefined : BET_ANSWERS[bet]));

const out = ref<string>();
const tried = ref<string[]>([]);

const resultOf = (page?: string) => {
  const answer = answerWith(toy.value, page ? [page] : []);
  const { right, wrong } = toy.value.verdicts ?? { right: 'Right', wrong: 'Wrong' };
  return {
    label: page ? toy.value.pulledLabel(page) : toy.value.allPages,
    answer: answer.text,
    right: answer.right,
    verdict: answer.right ? right : wrong,
  };
};

const results = computed(() => [resultOf(), ...tried.value.map(page => resultOf(page))]);
// The list keeps the right row, so the point stays made whatever the player pulls next.
const found = computed(() => results.value.some(result => result.right));
const outPage = computed(() => toy.value.pages.find(page => page.name === out.value));
const status = computed(() => {
  const { label, answer, verdict } = resultOf(out.value);
  return `${label}. ${toy.value.speaker} says “${answer}” ${verdict}.`;
});

const toggle = (page: string) => {
  if (out.value === page) {
    out.value = undefined;
    return;
  }
  out.value = page;
  if (!tried.value.includes(page)) {tried.value.push(page);}
};

const headline = useTemplateRef<HTMLElement>('headline');
const showAnswer = async () => {
  toggle(toy.value.misleading);
  await nextTick();
  // The button is gone now, so the focus moves to the verdict.
  headline.value?.focus();
};
</script>

<template>
  <LessonPanel :lesson="lesson" class="pull">
    <div class="pull__shelf">
      <div>
        <LessonHead :lesson="lesson" current="play" />
        <p class="pull__belief">“{{ lesson.bet.belief }}”</p>
        <p v-if="betAnswer" class="pull__bet">You bet: <strong>{{ betAnswer }}</strong></p>
      </div>
      <!-- On a phone the list is off the screen, so the question and the answer stand around the pages. -->
      <p class="pull__asked">“{{ toy.question }}”</p>
      <div role="group" :aria-label="toy.pullLabel" class="pull__pages">
        <button
          v-for="page in toy.pages"
          :key="page.name"
          type="button"
          class="pull__page"
          :aria-pressed="out === page.name"
          @click="toggle(page.name)"
        >
          <span class="pull__page-name">{{ page.name }}</span>
        </button>
      </div>
      <p role="status" class="pull__status" :class="{ 'pull__status--pinned': tried.length > 0 }">{{ status }}</p>
    </div>

    <div class="lesson-panel__paper pull__paper">
      <div class="pull__verdict">
        <h1 ref="headline" tabindex="-1" class="pull__headline" :class="{ 'stamp-in': found }">
          {{ found ? toy.after.headline : toy.before.headline }}
        </h1>
        <template v-if="found">
          <p class="pull__point">{{ toy.after.point }}</p>
          <p class="pull__study">{{ lesson.play.study }}</p>
          <AppButton class="pull__next panel-button" @click="emit('next')">{{ toy.after.next }}</AppButton>
        </template>
        <template v-else>
          <p class="pull__point">{{ toy.before.point }}</p>
          <AppButton variant="text" class="pull__skip panel-skip" @click="showAnswer">Show me the answer</AppButton>
        </template>
      </div>

      <div class="pull__answers">
        <h2 class="pull__question">“{{ toy.question }}”</h2>
        <ul class="pull__results">
          <li v-for="result in results" :key="result.label" class="pull__result" :class="{ 'pull__result--right': result.right }">
            <span class="pull__label">{{ result.label }}</span>
            <span class="pull__answer">{{ result.answer }}</span>
            <span class="pull__mark" :class="{ 'pull__mark--correct': result.right !== (toy.endsOnWrong ?? false) }">{{ result.verdict }}</span>
          </li>
        </ul>
        <p v-if="outPage" class="pull__text">{{ outPage.name }}: “{{ outPage.text }}”</p>
        <p v-if="found" class="pull__note">{{ lesson.play.note }}</p>
      </div>
    </div>
  </LessonPanel>
</template>

<style scoped>
/* The white side reaches the bottom corners, so the panel has its color. */
.pull {
  background-color: var(--color-bg);
}

.pull__shelf {
  display: grid;
  gap: 16px;
  padding: 24px 24px 28px;
  background-color: var(--cover-base);
}

.pull__belief {
  margin-top: 22px;
  font-size: 1.875rem;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.03em;
  text-wrap: balance;
}

.pull__bet {
  margin-top: 10px;
  color: var(--cover-light);
}

.pull__bet strong {
  font-weight: 700;
  color: white;
}

.pull__asked {
  margin-top: 8px;
  font-size: 1.25rem;
  font-weight: 700;
}

.pull__pages {
  display: grid;
  gap: 6px;
}

.pull__page {
  min-height: 48px;
  padding: 10px 18px;
  border: 1px solid transparent;
  border-radius: var(--corner-md);
  background-color: var(--cover-mid);
  color: white;
  font-weight: 700;
  text-align: start;
  cursor: pointer;
  transition: background-color var(--duration-base) var(--ease-out), translate var(--duration-base) var(--ease-out);
}

/* Pages 2 and 3 have one color, because the two refund pages of the first lesson look alike. */
.pull__page:nth-child(2),
.pull__page:nth-child(3),
.pull__page:nth-child(5),
.pull__page:nth-child(7) {
  background-color: var(--cover-light);
  color: var(--color-text-primary);
}

.pull__page[aria-pressed='true'] {
  background-color: var(--cover-highlight);
  color: var(--color-text-primary);
  translate: 24px 0;
}

.pull__paper {
  display: grid;
  align-content: start;
  gap: 32px;
  text-wrap: pretty;
}

.pull__headline {
  width: fit-content;
  font-size: 1.875rem;
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.03em;
  text-wrap: balance;
  transform-origin: left;
}

.pull__point {
  margin-top: 14px;
  font-size: 1.125rem;
}

.pull__study {
  margin-top: 12px;
  color: var(--color-text-secondary);
}

.pull__next {
  margin-top: 26px;
}

.pull__skip {
  margin-top: 18px;
}

.pull__answers {
  container-type: inline-size;
}

.pull__question {
  margin-bottom: 14px;
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.pull__results {
  border-top: 1px solid var(--color-border);
}

.pull__result {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  column-gap: 20px;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-border);
}

.pull__label {
  grid-column: 1;
  color: var(--color-text-secondary);
}

.pull__answer {
  grid-column: 1;
  font-weight: 500;
}

.pull__mark {
  grid-area: 1 / 2 / span 2;
  color: var(--color-incorrect);
  font-weight: 700;
}

.pull__result--right .pull__answer {
  font-weight: 700;
}

.pull__mark--correct {
  color: var(--color-correct);
}

.pull__text {
  margin-top: 18px;
}

.pull__note {
  margin-top: 18px;
  color: var(--color-text-secondary);
  font-size: 1rem;
}

/* A list with room puts the page, the answer and the result on one line. */
@container (min-width: 520px) {
  .pull__result {
    grid-template-columns: 230px 1fr auto;
    align-items: baseline;
    padding: 16px 0;
  }

  .pull__answer {
    grid-column: 2;
    font-size: 1.25rem;
  }

  .pull__mark {
    grid-area: 1 / 3;
  }
}

/* The pages reach below a small screen. So after the first pull, the last answer stays at the bottom edge until the player scrolls past it. */
@media (max-width: 1023px) {
  /* Nothing sticks inside "hidden". */
  .pull {
    overflow: clip;
  }

  .pull__status {
    margin: 0 -24px -28px;
    padding: 14px 24px max(14px, env(safe-area-inset-bottom));
    border-top: 1px solid var(--cover-mid);
    background-color: var(--cover-base);
    font-weight: 700;
  }

  /* A page that gets the focus isn't under the header, or under the answer below. */
  .pull__page {
    scroll-margin-top: 8.5rem;
  }
}

/* On a lower screen the answer would leave no room for a page. */
@media (max-width: 1023px) and (min-height: 20rem) {
  .pull__status--pinned {
    position: sticky;
    bottom: 0;
  }

  .pull__page {
    scroll-margin-bottom: 9rem;
  }
}

/* `lg:` counts in rem. With a large font it starts later than this layout, so these two hide here. */
@media (min-width: 1024px) {
  .pull__asked {
    display: none;
  }

  /* Only for a screen reader: the list shows the same. */
  .pull__status {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .pull__shelf {
    grid-template-columns: minmax(300px, 1fr) minmax(0, 676px);
    gap: clamp(32px, 3.75vw, 48px);
    min-height: 470px;
    padding: 40px 64px 0;
  }

  .pull__belief {
    margin-top: 40px;
    /* The pages stand at the lower edge of this column, so a large font must not push them off the screen. */
    font-size: min(2.875rem, max(46px, 3.6vw));
    line-height: 1.06;
    letter-spacing: -0.035em;
  }

  .pull__bet {
    margin-top: 20px;
  }

  .pull__pages {
    display: flex;
    align-items: flex-end;
    gap: 10px;
  }

  .pull__page {
    display: flex;
    flex: 1;
    justify-content: center;
    min-height: var(--spine-height);
    padding: 18px 0;
    border-radius: var(--corner-md) var(--corner-md) 0 0;
    font-size: 1.25rem;
  }

  .pull__page-name {
    writing-mode: vertical-rl;
  }

  .pull__page:nth-child(1) { --spine-height: 236px; }
  .pull__page:nth-child(2) { --spine-height: 270px; }
  .pull__page:nth-child(3) { --spine-height: 262px; }
  .pull__page:nth-child(4) { --spine-height: 246px; }
  .pull__page:nth-child(5) { --spine-height: 230px; }
  .pull__page:nth-child(6) { --spine-height: 262px; }
  .pull__page:nth-child(7) { --spine-height: 240px; }

  .pull__page[aria-pressed='true'] {
    border-radius: var(--corner-md);
    translate: 0 -104px;
  }

  /* The verdict comes first in the page, because it holds the order to act, and stands at the right. */
  .pull__paper {
    grid-template-columns: minmax(0, 5fr) minmax(0, 4fr);
    column-gap: clamp(48px, 5.6vw, 72px);
    padding: 40px 64px;
  }

  .pull__verdict {
    grid-area: 1 / 2;
  }

  .pull__answers {
    grid-area: 1 / 1;
  }

  .pull__headline {
    font-size: 2.375rem;
  }

  .pull__point {
    font-size: 1.25rem;
  }

  .pull__question {
    margin-bottom: 18px;
    font-size: 1.75rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pull__page {
    transition: none;
  }
}
</style>
