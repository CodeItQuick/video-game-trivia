<script setup lang="ts">
/**
QUIZ-1428, QUIZ-1429. The boss fight of a lesson with a `boss`: the belief against the player. The rules
are in fight.ts, and the look in docs/design/lessons.md. `leave` opens the sources.
`isShown` says that its step is the open one. The slot is for a note at the end.
*/
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue';
import type { Boss, BossQuestion, LessonView } from '../lesson-types';
import LessonHead from '../play/LessonHead.vue';
import LessonPanel from '../play/LessonPanel.vue';
import { lineOf, moodOf, type FightScreen } from './boss-mood';
import BossPicture from './BossPicture.vue';
import { bossShapeFor, CANVAS, faceMiddleOf } from './bosses';
import { isOver, isWon, settle, startFight, strike, sureLine } from './fight';
import FightEnd from './FightEnd.vue';
import FightQuestion from './FightQuestion.vue';
import FightResult from './FightResult.vue';
import LifeBar from './LifeBar.vue';

const { lesson, boss, questions, isShown = true } = defineProps<{
  lesson: LessonView;
  boss: Boss;
  questions: BossQuestion[];
  isShown?: boolean;
}>();
const emit = defineEmits<{ back: []; leave: []; finished: [] }>();

const fight = ref(startFight(questions.length));
const screen = ref<FightScreen>('question');
// One live region from the first render, so a screen reader hears every result.
const said = ref('');

const roundIndex = computed(() => (screen.value === 'question' ? fight.value.rounds.length : fight.value.rounds.length - 1));
const question = computed(() => questions[roundIndex.value]!);
const shape = computed(() => bossShapeFor(lesson.id));
const subject = computed(() => lesson.branchLabel ?? 'its subject');

const mood = computed(() => moodOf(fight.value, screen.value));
const line = computed(() => lineOf(fight.value, screen.value, boss));
const isRising = computed(() => screen.value === 'question' && fight.value.rounds.length === 0);
// The tail points at the face, which stands at the left in one lesson.
const tailPlace = computed(() => faceMiddleOf(shape.value) / CANVAS.width);
const bubble = computed(() => {
  const isHit = screen.value === 'result';
  const wait = isRising.value ? 550 : 0;
  return {
    // A new key, so each new line pops.
    key: `${screen.value}-${roundIndex.value}`,
    isLoud: line.value === boss.belief,
    motion: { '--say-delay': `${isHit ? 450 : wait}ms`, '--tail': tailPlace.value },
  };
});
const beliefLost = computed(() => fight.value.belief.before - fight.value.belief.left);

const lookedAt = ref<number>();
const look = computed(() => (lookedAt.value === undefined ? undefined : lookedAt.value / Math.max(1, question.value.options.length - 1)));

// The page hides a step and shows it again, and a browser then plays every animation over. So a
// fight that the player left shows its end state until the next hit in it.
const isSettled = ref(false);
watch(() => isShown, shown => {
  if (shown) {return;}
  isSettled.value = true;
});

// Each move takes away the control it came from, so the focus goes to the new heading. A
// phone shows the boss first, so the focus does not scroll the page.
const arena = useTemplateRef<HTMLElement>('arena');
const showTop = async () => {
  await nextTick();
  const target = arena.value?.querySelector<HTMLElement>('h1');
  document.documentElement.scrollTop = 0;
  target?.focus({ preventScroll: true });
};

const onStrike = (pick: number, force: number) => {
  const { answer, options } = question.value;
  const isRight = pick === answer;
  isSettled.value = false;
  fight.value = strike(fight.value, { pick, force, isRight });
  screen.value = 'result';
  const { belief, you } = fight.value;
  // The heading takes the focus and says right or wrong, so this says the rest.
  said.value = `The answer is “${options[answer]}”. The belief has ${belief.left} of ${belief.full} left. You have ${you.left} of ${you.full} left.`;
  void showTop();
};
const goOn = () => {
  fight.value = settle(fight.value);
  lookedAt.value = undefined;
  said.value = '';
  const isEnd = isOver(fight.value);
  screen.value = isEnd ? 'end' : 'question';
  void showTop();
  if (!isEnd) {return;}
  const outcome = isWon(fight.value) ? 'The belief is gone.' : `The belief has ${fight.value.belief.left} left.`;
  said.value = `${outcome} ${sureLine(fight.value.rounds)}`;
  emit('finished');
};
const fightAgain = () => {
  isSettled.value = false;
  fight.value = startFight(questions.length);
  screen.value = 'question';
  said.value = '';
  void showTop();
};
</script>

<template>
  <LessonPanel :lesson="lesson" class="fight" :class="{ 'lesson-panel--split': screen !== 'end', 'fight--settled': isSettled }">
    <p class="sr-only" role="status">{{ said }}</p>
    <div ref="arena" class="fight__screen">
      <FightEnd v-if="screen === 'end'" :lesson="lesson" :boss="boss" :fight="fight" :shape="shape" :subject="subject" @again="fightAgain" @leave="emit('leave')">
        <slot />
      </FightEnd>
      <template v-else>
        <div class="lesson-panel__side fight__arena">
          <LessonHead :lesson="lesson" />
          <LifeBar name="The belief" :life="fight.belief" class="fight__belief" />
          <div class="fight__stage">
            <p :key="bubble.key" class="fight__bubble" :class="{ 'fight__bubble--loud': bubble.isLoud }" :style="bubble.motion">“{{ line }}”</p>
            <BossPicture :shape="shape" :subject="subject" :life="fight.belief" :mood="mood" :screen="screen" :is-rising="isRising" :look="look" />
          </div>
          <span v-if="beliefLost > 0" class="fight__blow" aria-hidden="true">−{{ beliefLost }}</span>
        </div>
        <div class="lesson-panel__paper fight__yours">
          <p class="fight__round">Round <strong class="fight__number">{{ roundIndex + 1 }}</strong> of {{ questions.length }}</p>
          <LifeBar name="You" :life="fight.you" is-yours class="fight__you" />
          <FightQuestion v-if="screen === 'question'" :key="roundIndex" :question="question" @strike="onStrike" @look="lookedAt = $event" @back="emit('back')" @leave="emit('leave')" />
          <FightResult v-else :fight="fight" :question="question" @next="goOn" />
        </div>
      </template>
    </div>
  </LessonPanel>
</template>

<style scoped>
.fight {
  position: relative;
}

/* The two sides are cells of the panel itself. */
.fight__screen {
  display: contents;
}

.fight__arena {
  position: relative;
  padding-bottom: 0;
  overflow: hidden;
}

.fight__belief {
  margin-top: 14px;
}

.fight__stage {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 176px;
  align-items: end;
  gap: 14px;
  min-height: 176px;
}

.fight__bubble {
  position: relative;
  align-self: center;
  justify-self: start;
  max-width: 400px;
  margin: 14px 0 40px;
  padding: 12px 16px 14px;
  border-radius: var(--corner-xl);
  background-color: var(--color-bg);
  color: var(--color-text-primary);
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
  text-wrap: balance;
  animation: pop 350ms var(--ease-out) var(--say-delay) backwards;
}

@keyframes pop {
  from { opacity: 0; transform: scale(0.8) translateY(12px); }
}

/* What the belief just lost. It flies off, so its end state is gone. */
.fight__blow {
  position: absolute;
  top: 45%;
  right: 40px;
  color: var(--cover-highlight);
  font-size: 5.625rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.06em;
  opacity: 0;
  pointer-events: none;
  animation: blow 1.1s var(--ease-out);
}

@keyframes blow {
  0% { opacity: 0; transform: scale(0.4); }
  25% { opacity: 1; transform: scale(1.12) rotate(-6deg); }
  70% { opacity: 1; transform: scale(1) rotate(-6deg); }
  100% { opacity: 0; transform: translateY(-40px) rotate(-6deg); }
}

/* The tail points at the boss, which stands at the right on a phone and below on a wide screen. */
.fight__bubble::after {
  content: '';
  position: absolute;
  right: -14px;
  bottom: 16px;
  border: solid transparent;
  border-width: 0 0 16px 16px;
  border-bottom-color: var(--color-bg);
}

.fight__yours {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.fight__round {
  position: absolute;
  z-index: 1;
  bottom: 100%;
  left: 24px;
  margin-bottom: -16px;
  padding: 5px 16px;
  border-radius: var(--corner-full);
  background-color: var(--cover-highlight);
  font-size: 1rem;
  line-height: 1.1;
}

.fight__number {
  font-size: 1.125rem;
  font-weight: 700;
}

@media (min-width: 1024px) {
  .fight__belief {
    margin-top: 18px;
    padding-right: 44px;
  }

  .fight__stage {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    min-height: 0;
    container-type: inline-size;
  }

  .fight__bubble {
    align-self: flex-start;
    margin: auto 0 26px;
    padding: 14px 22px 16px;
    font-size: 1.5rem;
    line-height: 1.2;
  }

  .fight__bubble--loud {
    font-size: clamp(1.6875rem, 2.9vw, 2.25rem);
    line-height: 1.05;
    letter-spacing: -0.035em;
  }

  .fight__bubble::after {
    right: auto;
    bottom: -17px;
    /* Along the stage, like the face, but never past the end of a short line. */
    left: min(100cqi * var(--tail), 100% - 42px);
    border-width: 18px 20px 0 0;
    border-color: var(--color-bg) transparent transparent;
  }

  .fight__blow {
    top: 42%;
    right: 36px;
    font-size: 8.125rem;
  }

  /* The round stands where the two sides meet. */
  .fight__round {
    top: 72px;
    bottom: auto;
    left: -46px;
    display: grid;
    place-content: center;
    width: 92px;
    height: 92px;
    margin: 0;
    padding: 0;
    text-align: center;
  }

  .fight__number {
    display: block;
    font-size: 2.125rem;
    line-height: 1;
    letter-spacing: -0.04em;
  }

  .fight__you {
    margin-top: 48px;
    padding-left: 44px;
  }
}

/* The rule of each class in the fight is its end state, so with no animation it is there at once. */
.fight--settled :deep(*) {
  animation: none !important;
  transition: none !important;
}

@media (prefers-reduced-motion: reduce) {
  .fight :deep(*) {
    animation: none !important;
    transition: none !important;
  }
}

/* High contrast mode paints the whole box of the tail, and drops the ground that shows the bubble. */
@media (forced-colors: active) {
  .fight__bubble {
    border: 1px solid;
  }

  .fight__bubble::after {
    display: none;
  }
}
</style>
