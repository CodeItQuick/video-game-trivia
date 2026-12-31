<script setup lang="ts">
/**
QUIZ-1428. The boss fight of a lesson with a `boss`: the belief against the player. The rules
are in fight.ts, and the look in docs/design/lessons.md. `leave` opens the sources.
*/
import { computed, nextTick, ref, useTemplateRef } from 'vue';
import type { Boss, BossQuestion, LessonView } from '../lesson-types';
import LessonHead from '../play/LessonHead.vue';
import LessonPanel from '../play/LessonPanel.vue';
import BossPicture from './BossPicture.vue';
import { bossShapeFor } from './bosses';
import { isOver, settle, startFight, strike } from './fight';
import FightEnd from './FightEnd.vue';
import FightQuestion from './FightQuestion.vue';
import FightResult from './FightResult.vue';
import LifeBar from './LifeBar.vue';

const { lesson, boss, questions } = defineProps<{ lesson: LessonView; boss: Boss; questions: BossQuestion[] }>();
const emit = defineEmits<{ back: []; leave: []; finished: [] }>();

const fight = ref(startFight(questions.length));
const screen = ref<'question' | 'result' | 'end'>('question');
// One live region from the first render, so a screen reader hears every result.
const said = ref('');

const roundIndex = computed(() => (screen.value === 'question' ? fight.value.rounds.length : fight.value.rounds.length - 1));
const question = computed(() => questions[roundIndex.value]!);
const shape = computed(() => bossShapeFor(lesson.id));
const subject = computed(() => lesson.branchLabel ?? 'its subject');

// Each move takes away the control it came from, so the focus goes to what replaced it. A
// phone shows the boss first, so the focus does not scroll the page.
const arena = useTemplateRef<HTMLElement>('arena');
const showTop = async (selector: string) => {
  await nextTick();
  const target = arena.value?.querySelector<HTMLElement>(selector);
  document.documentElement.scrollTop = 0;
  target?.focus({ preventScroll: true });
};

const onStrike = (pick: number, force: number) => {
  const { answer, options } = question.value;
  const isRight = pick === answer;
  fight.value = strike(fight.value, { pick, force, isRight });
  screen.value = 'result';
  const { belief, you } = fight.value;
  said.value = `${isRight ? 'Right' : 'Wrong'}. The answer is “${options[answer]}”. The belief has ${belief.left} of ${belief.full} left. You have ${you.left} of ${you.full} left.`;
  void showTop('.fight-next');
};
const goOn = () => {
  fight.value = settle(fight.value);
  said.value = '';
  const isEnd = isOver(fight.value);
  screen.value = isEnd ? 'end' : 'question';
  void showTop('h1');
  if (isEnd) {emit('finished');}
};
const fightAgain = () => {
  fight.value = startFight(questions.length);
  screen.value = 'question';
  said.value = '';
  void showTop('h1');
};
</script>

<template>
  <LessonPanel :lesson="lesson" class="fight" :class="{ 'lesson-panel--split': screen !== 'end' }">
    <p class="sr-only" role="status">{{ said }}</p>
    <div ref="arena" class="fight__screen">
      <FightEnd v-if="screen === 'end'" :lesson="lesson" :boss="boss" :fight="fight" @again="fightAgain" @leave="emit('leave')" />
      <template v-else>
        <div class="lesson-panel__side fight__arena">
          <LessonHead :lesson="lesson" />
          <LifeBar name="The belief" :life="fight.belief" class="fight__belief" />
          <div class="fight__stage">
            <p class="fight__bubble fight__bubble--loud">“{{ boss.belief }}”</p>
            <BossPicture :shape="shape" :subject="subject" class="fight__picture" />
          </div>
        </div>
        <div class="lesson-panel__paper fight__yours">
          <p class="fight__round">Round <strong class="fight__number">{{ roundIndex + 1 }}</strong> of {{ questions.length }}</p>
          <LifeBar name="You" :life="fight.you" is-yours class="fight__you" />
          <FightQuestion v-if="screen === 'question'" :key="roundIndex" :question="question" @strike="onStrike" @back="emit('back')" @leave="emit('leave')" />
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
    left: 50%;
    border-width: 18px 20px 0 0;
    border-color: var(--color-bg) transparent transparent;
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
</style>
