<script setup lang="ts">
/**
QUIZ-1409. The third screen of a lesson: a teammate asks for a call on a made-up job, and
says what came of it. The right call shows the job after the change and what the player
leaves with. A wrong one can be tried again as often as the player likes.
*/
import { computed, nextTick, ref, useTemplateRef } from 'vue';
import AppButton from '../../../components/AppButton.vue';
import SubjectCover from '../../../components/SubjectCover.vue';
import type { PlayedLessonView } from '../lesson-types';
import BeliefStrip from './BeliefStrip.vue';
import { recapFor } from './lesson-bet';
import LessonHead from './LessonHead.vue';
import LessonPanel from './LessonPanel.vue';

const { lesson, bet } = defineProps<{ lesson: PlayedLessonView; bet?: number }>();
const emit = defineEmits<{ next: [] }>();

const JOB_RUNS = 10;

const pickedIndex = ref<number>();
const picked = computed(() => (pickedIndex.value === undefined ? undefined : lesson.decide.options[pickedIndex.value]));
const isRight = computed(() => picked.value?.right === true);
const recap = computed(() => recapFor(bet, lesson.decide));
const initial = computed(() => lesson.decide.who.charAt(0));

// The second row appears before the reply that takes the focus, so it is said too.
const outcome = computed(() => {
  const { after, unit } = lesson.decide.job;
  return isRight.value ? `${after.label}: ${after.good} of ${JOB_RUNS} ${unit}` : '';
});

const results = computed(() => {
  const { before, after } = lesson.decide.job;
  return isRight.value ? [before, after] : [before];
});
// The step of 7 spreads the good runs over the row.
const isGoodRun = (index: number, good: number) => (index * 7) % JOB_RUNS < good;

// Each move takes away the control it came from, so the focus goes to what replaced it.
const chat = useTemplateRef<HTMLElement>('chat');
const focusOn = async (selector: string) => {
  await nextTick();
  const target = chat.value?.querySelector<HTMLElement>(selector);
  target?.focus();
};
const pick = (index: number) => {
  pickedIndex.value = index;
  void focusOn('.decide__reply');
};
const tryAgain = () => {
  pickedIndex.value = undefined;
  void focusOn('.decide__answer');
};
</script>

<template>
  <LessonPanel :lesson="lesson" class="lesson-panel--split">
    <div class="lesson-panel__side">
      <LessonHead :lesson="lesson" current="decide" large />
      <h2 class="decide__job">{{ lesson.decide.job.title }}</h2>
      <p class="decide__made-up">A made-up job, to try the idea on.</p>
      <div v-for="(result, row) in results" :key="result.label" class="decide__result">
        <p class="decide__count">
          <strong>{{ result.label }}</strong>
          <span>{{ result.good }} of {{ JOB_RUNS }} {{ lesson.decide.job.unit }}</span>
        </p>
        <div class="decide__cells" :class="{ 'decide__cells--arriving': row > 0 }" aria-hidden="true">
          <span
            v-for="run in JOB_RUNS"
            :key="run"
            class="decide__cell"
            :class="{ 'decide__cell--good': isGoodRun(run - 1, result.good) }"
            :style="{ '--run': run - 1 }"
          >{{ isGoodRun(run - 1, result.good) ? '✓' : '✕' }}</span>
        </div>
      </div>
      <SubjectCover :subject="lesson.branchId ?? ''" class="decide__cover" />
    </div>

    <div ref="chat" class="lesson-panel__paper decide__chat">
      <BeliefStrip :belief="lesson.bet.belief" :bet="bet" />
      <p class="sr-only" role="status">{{ outcome }}</p>
      <div class="decide__message">
        <span class="decide__avatar" aria-hidden="true">{{ initial }}</span>
        <div>
          <p class="decide__who">{{ lesson.decide.who }}</p>
          <p>{{ lesson.decide.ask }}</p>
        </div>
      </div>

      <div v-if="!picked" class="decide__answers" role="group" aria-label="Your answer">
        <AppButton
          v-for="(option, index) in lesson.decide.options"
          :key="option.text"
          variant="secondary"
          class="decide__bubble decide__answer"
          @click="pick(index)"
        >
          {{ option.text }}
        </AppButton>
      </div>

      <template v-else>
        <p class="decide__bubble decide__picked"><span class="sr-only">You: </span>{{ picked.text }}</p>
        <div class="decide__message decide__reply" tabindex="-1">
          <span class="decide__avatar" aria-hidden="true">{{ initial }}</span>
          <div>
            <p class="decide__who">{{ lesson.decide.who }}</p>
            <p>{{ picked.reply }}</p>
          </div>
        </div>
        <AppButton v-if="!isRight" variant="text" class="decide__again" @click="tryAgain">Try another answer</AppButton>
        <template v-else>
          <section class="decide__recap">
            <h2 class="decide__heading">{{ recap.heading }}</h2>
            <dl class="decide__lines">
              <div v-if="recap.walkedIn">
                <dt>You walked in with</dt>
                <dd><s v-if="recap.isStruck" class="decide__struck">{{ recap.walkedIn }}</s><template v-else>{{ recap.walkedIn }}</template></dd>
              </div>
              <div>
                <dt>You’re leaving with</dt>
                <dd class="decide__leaving">{{ lesson.decide.leaving }}</dd>
              </div>
            </dl>
          </section>
          <div class="decide__way-on">
            <AppButton class="panel-button" @click="emit('next')">Prove it in 3 questions</AppButton>
            <p class="decide__about">All three are about this idea.</p>
          </div>
        </template>
      </template>
    </div>
  </LessonPanel>
</template>

<style scoped>
.decide__job {
  margin-top: 22px;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.decide__made-up {
  font-size: 0.9375rem;
  color: var(--cover-light);
}

.decide__result {
  margin-top: 14px;
}

.decide__result + .decide__result {
  margin-top: 28px;
}

.decide__count {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  column-gap: 16px;
  margin-bottom: 10px;
}

.decide__count strong {
  font-size: 1.25rem;
  font-weight: 700;
}

.decide__cells {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 7px;
}

.decide__cell {
  display: grid;
  place-items: center;
  height: 1.875rem;
  border: 2px solid var(--cover-light);
  border-radius: var(--corner-sm);
  font-weight: 700;
}

.decide__cell--good {
  border-color: var(--cover-highlight);
  background-color: var(--cover-highlight);
  color: var(--color-text-primary);
}

.decide__cells--arriving .decide__cell {
  animation: fade-in var(--duration-base) var(--ease-out) calc(var(--run) * 40ms) backwards;
}

.decide__cover {
  display: none;
}

.decide__chat {
  display: flex;
  flex-direction: column;
  gap: 18px;
  text-wrap: pretty;
}

.decide__message {
  display: flex;
  gap: 14px;
}

.decide__reply {
  border-radius: var(--corner-sm);
}

.decide__avatar {
  flex: none;
  display: grid;
  place-items: center;
  width: 2.625rem;
  height: 2.625rem;
  border-radius: 50%;
  background-color: var(--color-cover-teal-mid);
  color: white;
  font-weight: 700;
}

.decide__who {
  font-size: 1rem;
  font-weight: 700;
}

.decide__answers {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 16px;
}

.decide__bubble {
  max-width: 86%;
  padding: 12px 18px;
  border-radius: var(--corner-xl) var(--corner-xl) var(--corner-sm) var(--corner-xl);
  text-align: left;
}

.decide__picked {
  align-self: flex-end;
  background-color: var(--color-accent);
  color: white;
}

/* Under the words of the reply, past the avatar. */
.decide__again {
  align-self: flex-start;
  margin: -8px 0 0 calc(2.625rem + 14px);
  font-size: 1rem;
}

.decide__recap {
  padding: 22px 24px;
  border-radius: var(--corner-xl);
  background-color: var(--color-surface);
}

.decide__heading {
  margin-bottom: 14px;
  font-size: 1.625rem;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.decide__lines {
  display: grid;
  gap: 12px;
}

.decide__lines dt {
  font-size: 0.9375rem;
  color: var(--color-text-secondary);
}

.decide__lines dd {
  font-size: 1.125rem;
}

.decide__leaving {
  font-weight: 700;
}

/* A drawn line, because a text decoration cannot grow. It runs on over a second line of text. */
.decide__struck {
  text-decoration: none;
  background: linear-gradient(currentcolor, currentcolor) no-repeat 0 58% / 100% 1.5px;
  animation: strike 300ms var(--ease-out) backwards;
}

@keyframes strike {
  from { background-size: 0 1.5px; }
}

.decide__way-on {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px 24px;
}

.decide__about {
  font-size: 0.9375rem;
  color: var(--color-text-secondary);
}

@media (min-width: 1024px) {
  .decide__job {
    margin-top: 44px;
    font-size: 1.5rem;
  }

  .decide__made-up {
    font-size: 1rem;
  }

  .decide__result {
    margin-top: 22px;
  }

  .decide__cell {
    height: 2.25rem;
  }

  /* From edge to edge of the side, and one height, so it stays where it is when the second row comes. */
  .decide__cover {
    display: block;
    flex: none;
    width: calc(100% + 72px);
    height: 300px;
    margin: auto -36px 0;
    padding-top: 28px;
  }

  .decide__chat {
    gap: 20px;
  }

  .decide__message {
    margin-top: 10px;
  }

  .decide__reply {
    margin-top: 0;
  }

  .decide__bubble {
    padding: 13px 22px;
  }

  .decide__recap {
    margin-top: 10px;
    padding: 28px 32px;
  }

  .decide__heading {
    margin-bottom: 18px;
    font-size: 2rem;
  }

  .decide__lines dt {
    font-size: 1rem;
  }

  .decide__lines dd {
    font-size: 1.25rem;
  }

  .decide__way-on {
    margin-top: 8px;
  }

  .decide__about {
    font-size: 1.125rem;
  }
}

/* The delay of a cell outlasts the short durations of style.css, so it goes too. */
@media (prefers-reduced-motion: reduce) {
  .decide__cells--arriving .decide__cell,
  .decide__struck {
    animation: none;
  }
}
</style>
