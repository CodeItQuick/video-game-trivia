<script setup lang="ts">
/**
QUIZ-1428, QUIZ-1429. The end of the fight, on the whole panel. A player who won goes on, and one who
did not is asked to fight again first.
*/
import { computed } from 'vue';
import AppButton from '../../../components/AppButton.vue';
import type { Boss, LessonView } from '../lesson-types';
import LessonHead from '../play/LessonHead.vue';
import { moodOf } from './boss-mood';
import BossPicture from './BossPicture.vue';
import type { BossShape } from './bosses';
import { endWords, isWon, type Fight } from './fight';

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
    </div>
    <div class="fight-end__side">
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

  .fight-end__belief {
    margin-top: 48px;
  }

  .fight-end__ways {
    width: auto;
  }
}
</style>
