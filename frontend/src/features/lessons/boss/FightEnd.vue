<script setup lang="ts">
/**
QUIZ-1428 to QUIZ-1430. The end of the fight, on the whole panel. A player who won goes on, and one who
did not is asked to fight again first. The slot is for a note under the buttons.
*/
import { computed } from 'vue';
import AppButton from '../../../components/AppButton.vue';
import type { Boss, LessonView } from '../lesson-types';
import LessonHead from '../play/LessonHead.vue';
import { moodOf } from './boss-mood';
import BossPicture from './BossPicture.vue';
import type { BossShape } from './bosses';
import { endWords, FORCES, isWon, sureLine, type Fight } from './fight';
import ForceMarks from './ForceMarks.vue';

const { lesson, boss, fight, shape, subject } = defineProps<{
  lesson: LessonView;
  boss: Boss;
  fight: Fight;
  shape: BossShape;
  subject: string;
}>();
const emit = defineEmits<{ again: []; leave: [] }>();

const hasWon = computed(() => isWon(fight));
const mood = computed(() => moodOf(fight, 'end'));
const rounds = computed(() => {
  const rows = fight.rounds.map((round, index) => ({
    number: index + 1,
    force: FORCES.find(force => force.size === round.force)!,
    isRight: round.isRight,
  }));
  return rows;
});
const sure = computed(() => sureLine(fight.rounds));
const words = computed(() => endWords(fight));
</script>

<template>
  <div class="fight-end">
    <div class="fight-end__words">
      <LessonHead :lesson="lesson" />
      <p class="fight-end__belief">
        <s v-if="hasWon" class="fight-end__struck">“{{ boss.belief }}”</s>
        <template v-else>“{{ boss.belief }}”</template>
      </p>
      <h1 tabindex="-1" class="fight-end__heading" :class="{ 'fight-end__heading--won': hasWon }">{{ words.heading }}</h1>
      <p v-if="hasWon" class="fight-end__leaving">{{ boss.leaving }}</p>
      <p v-else class="fight-end__line">{{ words.line }}</p>
      <div class="fight-end__ways">
        <template v-if="hasWon">
          <AppButton class="panel-button fight-leave" @click="emit('leave')">See the sources</AppButton>
          <AppButton variant="text" class="fight-again" @click="emit('again')">Fight it again</AppButton>
        </template>
        <template v-else>
          <AppButton class="panel-button fight-again" @click="emit('again')">Fight it again</AppButton>
          <AppButton variant="text" class="fight-leave" @click="emit('leave')">Go on to the sources</AppButton>
        </template>
      </div>
      <slot />
    </div>
    <div class="fight-end__side">
      <ol class="fight-end__rounds" aria-label="Your rounds">
        <li v-for="round in rounds" :key="round.number" class="fight-end__round">
          <span>Round {{ round.number }}</span>
          <span class="fight-end__force">{{ round.force.name }} <ForceMarks :size="round.force.size" class="fight-end__marks" /></span>
          <strong class="fight-end__verdict" :class="{ 'fight-end__verdict--right': round.isRight }">{{ round.isRight ? 'Right' : 'Wrong' }}</strong>
        </li>
      </ol>
      <p class="fight-end__sure">{{ sure }}</p>
      <BossPicture :shape="shape" :subject="subject" :life="fight.belief" :mood="mood" screen="end" class="fight-end__boss" />
    </div>
  </div>
</template>

<style scoped>
.fight-end {
  flex: 1;
  display: grid;
  grid-template-rows: auto 1fr;
  padding: 24px 24px 0;
}

.fight-end__words {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.fight-end__belief {
  margin-top: 28px;
  font-size: 1.5rem;
  line-height: 1.3;
  color: var(--cover-light);
  text-wrap: balance;
}

/* A drawn line, because a text decoration cannot grow. It runs on over a second line of text. */
.fight-end__struck {
  text-decoration: none;
  background: linear-gradient(var(--cover-highlight), var(--cover-highlight)) no-repeat 0 58% / 100% 4px;
  box-decoration-break: clone;
  animation: strike 400ms linear 700ms backwards;
}

@keyframes strike {
  from { background-size: 0 4px; }
}

.fight-end__heading {
  margin: 6px 0 22px;
  font-size: clamp(4rem, 10vw, 8.5rem);
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.06em;
}

.fight-end__heading--won {
  animation: stamp 500ms cubic-bezier(0.2, 1.4, 0.4, 1) 900ms backwards;
}

@keyframes stamp {
  from { opacity: 0; transform: scale(1.7) rotate(-5deg); }
}

.fight-end__heading:focus {
  outline: none;
}

.fight-end__leaving {
  font-size: 1.8125rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.fight-end__line {
  max-width: 34ch;
  font-size: 1.25rem;
}

.fight-end__ways {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 26px;
  width: 100%;
  margin-top: 30px;
}

.fight-end__side {
  display: flex;
  flex-direction: column;
}

.fight-end__rounds {
  margin-top: 28px;
}

.fight-end__round {
  display: grid;
  grid-template-columns: 1fr auto 74px;
  align-items: center;
  gap: 18px;
  padding: 12px 0;
  border-bottom: 1.5px solid var(--cover-mid);
}

.fight-end__force {
  display: flex;
  align-items: center;
  gap: 10px;
}

.fight-end__marks {
  --mark-height: 18px;

  color: var(--cover-light);
}

.fight-end__verdict {
  text-align: right;
}

.fight-end__verdict--right {
  color: var(--cover-highlight);
}

.fight-end__sure {
  margin-top: 16px;
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.35;
}

/* It stands on the bottom edge of the panel. */
.fight-end .fight-end__boss {
  max-width: 260px;
  margin-top: auto;
  padding-top: 34px;
}

@media (min-width: 1024px) {
  .fight-end .fight-end__boss {
    max-width: 440px;
  }

  .fight-end {
    grid-template-rows: 1fr;
    grid-template-columns: 1fr 1fr;
    gap: 0 56px;
    padding: 32px 56px 0;
  }

  .fight-end__words {
    padding-bottom: 48px;
  }

  .fight-end__belief,
  .fight-end__rounds {
    margin-top: 48px;
  }

  .fight-end__ways {
    width: auto;
  }
}

/* High contrast mode drops the drawn line, and paints the heading over the bottom of the belief. */
@media (forced-colors: active) {
  .fight-end__belief {
    position: relative;
    z-index: 1;
  }

  .fight-end__struck {
    text-decoration: line-through;
  }
}
</style>
