<script setup lang="ts">
/**
QUIZ-1407. The first screen of a lesson with a bet: the belief, and how much the player
buys it. Nothing is picked at the start. A player who comes back sees the kept bet.
*/
import { ref } from 'vue';
import AppButton from '../../../components/AppButton.vue';
import type { Bet, LessonView } from '../lesson-types';
import { BET_ANSWERS } from './lesson-bet';
import LessonHead from './LessonHead.vue';
import LessonPanel from './LessonPanel.vue';

const { lesson, bet, kept } = defineProps<{ lesson: LessonView; bet: Bet; kept?: number }>();
const emit = defineEmits<{ locked: [index: number] }>();

const picked = ref(kept);
const lockIn = () => {
  if (picked.value === undefined) {return;}
  emit('locked', picked.value);
};
</script>

<template>
  <LessonPanel :lesson="lesson" class="bet">
    <LessonHead :lesson="lesson" current="bet" />
    <p class="bet__said-in">{{ bet.saidIn }}</p>
    <h1 class="bet__belief">“{{ bet.belief }}”</h1>
    <form class="bet__form" @submit.prevent="lockIn">
      <fieldset class="bet__answers">
        <legend class="bet__question">Do you buy it?</legend>
        <div class="bet__bars">
          <label v-for="(answer, index) in BET_ANSWERS" :key="answer" class="bet__bar" :class="`bet__bar--${index}`">
            <input v-model="picked" type="radio" name="bet" :value="index" class="bet__radio" />
            {{ answer }}
          </label>
        </div>
      </fieldset>
      <!-- It stands above the bars on a wide screen, and comes after them in the page, so the choice is met first. -->
      <AppButton class="bet__lock panel-button" :disabled="picked === undefined" @click="lockIn">Lock it in</AppButton>
    </form>
  </LessonPanel>
</template>

<style scoped>
.bet {
  padding-top: 24px;
}

.bet > * {
  margin-inline: 24px;
}

.bet__said-in {
  margin-top: 34px;
  margin-bottom: 6px;
  color: var(--cover-light);
}

.bet__belief {
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.bet > .bet__form {
  margin: 28px 0;
}

.bet__question {
  margin: 0 24px 14px;
  font-size: 1.375rem;
  font-weight: 700;
}

.bet__bars {
  display: grid;
  gap: 8px;
}

.bet__bar {
  position: relative;
  display: flex;
  align-items: center;
  width: var(--bar-width);
  min-height: 52px;
  padding: 0 24px;
  border-radius: 0 var(--corner-lg) var(--corner-lg) 0;
  background-color: var(--cover-mid);
  color: white;
  font-weight: 700;
  cursor: pointer;
  transition: background-color var(--duration-base) var(--ease-out), translate var(--duration-base) var(--ease-out);
}

.bet__bar:nth-child(even) {
  background-color: var(--cover-light);
  color: var(--color-text-primary);
}

.bet__bar:has(:checked) {
  background-color: var(--cover-highlight);
  color: var(--color-text-primary);
}

/* The color alone does not tell every player which bar is picked. */
.bet__bar:has(:checked)::after {
  content: '✓' / '';
  margin-left: auto;
}

.bet__bar:has(:focus-visible) {
  z-index: 1;
  outline: 3px solid var(--panel-ring);
  outline-offset: 3px;
}

.bet__bar--0 { --bar-width: 46%; --bar-height: 120px; }
.bet__bar--1 { --bar-width: 58%; --bar-height: 178px; }
.bet__bar--2 { --bar-width: 50%; --bar-height: 140px; }
.bet__bar--3 { --bar-width: 70%; --bar-height: 214px; }
.bet__bar--4 { --bar-width: 92%; --bar-height: 340px; }

/* The bar is the control, so the native circle is there for the keyboard and a screen reader only. */
.bet__radio {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}

.bet__lock {
  width: calc(100% - 48px);
  margin: 20px 24px 0;
}

@media (min-width: 1024px) {
  .bet {
    padding-top: 40px;
  }

  .bet > * {
    margin-inline: 64px;
  }

  .bet__said-in {
    margin-top: 52px;
    margin-bottom: 12px;
    font-size: 1.25rem;
  }

  .bet__belief {
    font-size: clamp(3.75rem, 6.4vw, 5.125rem);
    line-height: 1.02;
    letter-spacing: -0.04em;
  }

  /* The question, the button and the bars share one cell. The tallest bar may stand
     beside the button, so a screen of 900 px holds all of it. */
  .bet > .bet__form {
    display: grid;
    flex: 1;
    min-height: 346px;
    margin: 40px 64px 0;
  }

  .bet__answers,
  .bet__lock {
    grid-area: 1 / 1;
  }

  .bet__answers {
    display: grid;
  }

  .bet__question {
    margin: 0;
    font-size: 1.625rem;
    line-height: 54px;
  }

  .bet__lock {
    place-self: start;
    width: auto;
    margin: 0 0 0 13rem;
  }

  .bet__bars {
    display: flex;
    align-items: flex-end;
    align-self: end;
    gap: 18px;
    margin-top: -54px;
  }

  .bet__bar {
    flex: 1;
    align-items: flex-start;
    width: auto;
    height: var(--bar-height);
    padding: 18px 20px;
    border-radius: var(--corner-lg) var(--corner-lg) 0 0;
    font-size: 1.375rem;
  }

  /* The shadow fills the gap that the rise leaves at the bottom edge. */
  .bet__bar:has(:checked) {
    box-shadow: 0 8px 0 var(--cover-highlight);
    translate: 0 -8px;
  }
}

/* High contrast mode drops the ground of each bar. */
@media (forced-colors: active) {
  .bet__bar {
    border: 1px solid;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bet__bar {
    transition: none;
  }
}
</style>
