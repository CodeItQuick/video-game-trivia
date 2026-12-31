<script setup lang="ts">
/**
QUIZ-1407. The belief of the lesson and the bet of the player, above each later page.
With no bet kept in this browser, only the belief.
*/
import { computed } from 'vue';
import { BET_ANSWERS } from './lesson-bet';

const { belief, bet } = defineProps<{ belief: string; bet?: number }>();

const answer = computed(() => (bet === undefined ? undefined : BET_ANSWERS[bet]));
</script>

<template>
  <div class="belief-strip">
    <p class="belief-strip__belief">“{{ belief }}”</p>
    <p v-if="answer" class="belief-strip__bet">You bet: <strong>{{ answer }}</strong></p>
  </div>
</template>

<style scoped>
.belief-strip {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 4px 12px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--color-border);
}

.belief-strip__belief {
  font-size: 1.1875rem;
  font-weight: 600;
}

.belief-strip__bet {
  color: var(--color-text-secondary);
}

.belief-strip__bet strong {
  font-weight: 700;
  color: var(--color-text-primary);
}
</style>
