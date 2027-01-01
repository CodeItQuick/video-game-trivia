<script setup lang="ts">
/**
QUIZ-1428. What came of a hit. A wrong answer opens the explanation, and a right one leaves
it for a player who wants it.
*/
import { computed } from 'vue';
import AppButton from '../../../components/AppButton.vue';
import type { BossQuestion } from '../lesson-types';
import { isOver, lastRound, resultHeading, type Fight } from './fight';

const { fight, question } = defineProps<{ fight: Fight; question: BossQuestion }>();
const emit = defineEmits<{ next: [] }>();

const round = computed(() => lastRound(fight)!);
const heading = computed(() => resultHeading(fight));
const nextLabel = computed(() => (isOver(fight) ? 'See how it ended' : 'Next round'));
</script>

<template>
  <div class="fight-result">
    <h1 tabindex="-1" class="fight-result__heading">{{ heading }}</h1>
    <p class="fight-result__question">{{ question.question }}</p>
    <ul class="fight-result__answers">
      <li v-if="!round.isRight" class="fight-result__answer fight-result__answer--wrong">
        {{ question.options[round.pick] }}
        <span class="fight-result__whose">Your answer</span>
      </li>
      <li class="fight-result__answer">
        {{ question.options[question.answer] }}
        <span class="fight-result__whose">{{ round.isRight ? 'Your answer, and the right one' : 'The right answer' }}</span>
      </li>
    </ul>
    <p v-if="fight.isHeld" class="fight-result__held">It won’t go down before the last question.</p>
    <details v-if="round.isRight" class="fight-result__details">
      <summary class="fight-result__summary">Why is that right?</summary>
      <p class="fight-result__why">{{ question.explanation }}</p>
    </details>
    <p v-else class="fight-result__why">{{ question.explanation }}</p>
    <AppButton class="panel-button fight-next" @click="emit('next')">{{ nextLabel }}</AppButton>
  </div>
</template>

<style scoped>
.fight-result {
  margin-top: 20px;
}

.fight-result__heading {
  margin-bottom: 18px;
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.fight-result__heading:focus {
  outline: none;
}

.fight-result__question,
.fight-result__held {
  font-weight: 600;
}

.fight-result__answers {
  display: grid;
  gap: 9px;
  margin: 14px 0 20px;
}

.fight-result__answer {
  --verdict: var(--color-correct);

  padding: 11px 20px;
  border: 2px solid var(--verdict);
  border-radius: var(--corner-lg);
  line-height: 1.35;
}

.fight-result__answer--wrong {
  --verdict: var(--color-incorrect);
}

.fight-result__whose {
  display: block;
  color: var(--verdict);
  font-size: 1rem;
  font-weight: 700;
}

.fight-result__held {
  margin-bottom: 12px;
}

.fight-result__summary {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
}

.fight-result__summary::-webkit-details-marker {
  display: none;
}

.fight-result__why {
  font-size: 1.0625rem;
  text-wrap: pretty;
}

.fight-next {
  margin-top: 24px;
}

@media (min-width: 1024px) {
  .fight-result {
    margin-top: 32px;
  }

  .fight-result__heading {
    font-size: clamp(2.375rem, 4.4vw, 3.5rem);
  }
}
</style>
