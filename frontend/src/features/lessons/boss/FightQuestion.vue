<script setup lang="ts">
/**
QUIZ-1428. One round: a question with four answers, and three hits that say how sure the
player is. The hits wait for an answer.
*/
import { computed, ref, useId, watch } from 'vue';
import AppButton from '../../../components/AppButton.vue';
import QuestionSetup from '../../../components/QuestionSetup.vue';
import type { BossQuestion } from '../lesson-types';
import { FORCES } from './fight';
import ForceMarks from './ForceMarks.vue';

const { question } = defineProps<{ question: BossQuestion }>();
const emit = defineEmits<{ strike: [pick: number, force: number]; back: []; leave: []; look: [option: number | undefined] }>();

const headingId = useId();
const picked = ref<number>();
// QUIZ-1429. The boss looks at the answer under the pointer, or the one with the focus, or the picked one.
const pointedAt = ref<number>();
const focusedOn = ref<number>();
const lookedAt = computed(() => pointedAt.value ?? focusedOn.value ?? picked.value);
watch(lookedAt, option => {
  emit('look', option);
});
const strikeWith = (force: number) => {
  if (picked.value === undefined) {return;}
  emit('strike', picked.value, force);
};
</script>

<template>
  <div class="fight-question">
    <QuestionSetup v-if="question.setup" :setup="question.setup" class="fight-question__setup" />
    <h1 :id="headingId" tabindex="-1" class="fight-question__heading">{{ question.question }}</h1>
    <fieldset class="fight-question__options" :aria-labelledby="headingId">
      <label v-for="(option, index) in question.options" :key="option" class="fight-option" @pointerenter="pointedAt = index" @pointerleave="pointedAt = undefined">
        <input
          v-model="picked"
          type="radio"
          :name="`answer-${headingId}`"
          :value="index"
          class="fight-option__radio"
          @focus="focusedOn = index"
          @blur="focusedOn = undefined"
        />
        {{ option }}
      </label>
    </fieldset>
    <div class="fight-question__sure" role="group" :aria-labelledby="`${headingId}-sure`">
      <h2 :id="`${headingId}-sure`" class="fight-question__how">How sure are you?</h2>
      <div class="fight-question__forces">
        <button
          v-for="force in FORCES"
          :key="force.size"
          type="button"
          class="fight-force"
          :class="`fight-force--${force.size}`"
          :disabled="picked === undefined"
          @click="strikeWith(force.size)"
        >
          {{ force.name }}<span class="sr-only">, {{ force.size }}</span>
          <ForceMarks :size="force.size" />
        </button>
      </div>
      <p class="fight-question__rule">If you’re right, it loses that much. If you’re wrong, you do.</p>
    </div>
    <div class="fight-question__ways">
      <AppButton variant="text" class="fight-back" @click="emit('back')">← Back</AppButton>
      <AppButton variant="text" class="fight-skip" @click="emit('leave')">Skip the fight</AppButton>
    </div>
  </div>
</template>

<style scoped>
.fight-question {
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-top: 20px;
}

/* The heading below keeps the space between the two. */
.fight-question .fight-question__setup {
  margin-bottom: 0;
  line-height: inherit;
}

.fight-question__heading {
  margin: 12px 0 18px;
  font-size: 1.5625rem;
  font-weight: 700;
  line-height: 1.16;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.fight-question__heading:focus {
  outline: none;
}

.fight-question__options {
  display: grid;
  gap: 9px;
  min-width: 0;
}

.fight-option {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 52px;
  padding: 10px 20px;
  border: 1.5px solid var(--color-border-control);
  border-radius: var(--corner-lg);
  line-height: 1.35;
  cursor: pointer;
}

/* The box is the control, so the native circle is there for the keyboard and a screen reader only. */
.fight-option__radio {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}

.fight-option:has(:checked) {
  border-color: var(--cover-base);
  background-color: var(--cover-base);
  color: white;
  font-weight: 600;
}

/* The color alone does not tell every player which answer is picked. */
.fight-option:has(:checked)::after {
  content: '✓' / '';
  margin-left: auto;
  padding-left: 12px;
}

.fight-option:has(:focus-visible) {
  outline: 3px solid var(--panel-ring);
  outline-offset: 3px;
}

.fight-question__sure {
  margin-top: auto;
  padding-top: 22px;
}

.fight-question__how {
  font-size: 1.3125rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.fight-question__forces {
  display: flex;
  align-items: stretch;
  gap: 8px;
  margin: 10px 0;
}

/* `--mark-height` is for the marks inside. */
.fight-force {
  --mark-height: 14px;

  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 62px;
  padding: 10px 6px;
  border: 1.5px solid var(--force-edge);
  border-radius: var(--corner-lg);
  background-color: var(--force-ground);
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  cursor: pointer;
}

.fight-force:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.fight-force--1 {
  --force-ground: var(--color-bg);
  --force-edge: var(--cover-base);
}

.fight-force--2 {
  --force-ground: var(--cover-light);
  --force-edge: var(--cover-light);

  flex-grow: 1.25;
}

.fight-force--3 {
  --force-ground: var(--cover-highlight);
  --force-edge: var(--cover-highlight);

  flex-grow: 1.6;
  font-size: 1.25rem;
}

.fight-question__rule {
  font-size: 1rem;
  color: var(--color-text-secondary);
}

.fight-question__ways {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  font-size: 1rem;
}

@media (hover: hover) {
  .fight-option:not(:has(:checked)):hover {
    border-color: var(--color-text-primary);
    background-color: var(--color-surface);
  }

  .fight-force:not(:disabled):hover {
    border-color: var(--color-text-primary);
  }
}

@media (min-width: 1024px) {
  .fight-question {
    margin-top: 30px;
  }

  .fight-question__heading {
    font-size: 1.8125rem;
  }

  .fight-question__forces {
    gap: 10px;
  }

  .fight-force {
    --mark-height: 22px;

    flex-direction: row;
    justify-content: space-between;
    padding: 8px 18px;
    font-size: 1.25rem;
  }

  .fight-force--3 {
    font-size: 1.5rem;
  }
}
</style>
