<script setup lang="ts">
/**
QUIZ-1400. The cover of a subject as a panel, beside a question and beside the
results. The slot takes what the screen adds, such as the place in the quiz.
*/
import { computed } from 'vue';
import SubjectCover from './SubjectCover.vue';
import { coverFor } from '../subject-covers';

const { subject, eyebrow = '' } = defineProps<{
  subject: string;
  title: string;
  eyebrow?: string;
}>();

const family = computed(() => {
  const cover = coverFor(subject);
  return cover.family;
});
</script>

<template>
  <div
    class="cover-panel"
    :class="`cover-${family}`"
  >
    <div class="cover-panel__text">
      <p
        v-if="eyebrow"
        class="cover-panel__eyebrow"
      >
        {{ eyebrow }}
      </p>
      <p class="cover-panel__title">
        {{ title }}
      </p>
      <slot />
    </div>
    <div class="cover-panel__drawing">
      <SubjectCover :subject="subject" />
    </div>
  </div>
</template>

<style scoped>
.cover-panel {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--corner-xl);
  background-color: var(--cover-base);
  color: var(--cover-light);
}

/* A title of three lines and the progress of a quiz stay within 170px on a phone. */
.cover-panel__text {
  padding: 16px 20px;
}

.cover-panel__title {
  margin-bottom: 8px;
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.025em;
  color: white;
}

/* On a phone the drawing would push the question off the screen. */
.cover-panel__drawing {
  display: none;
}

/* A fixed height, so the drawing stays in place from one question to the next. */
@media (min-width: 1024px) {
  .cover-panel {
    min-height: 32rem;
  }

  .cover-panel__text {
    padding: 32px;
  }

  .cover-panel__title {
    font-size: 1.875rem;
  }

  .cover-panel__drawing {
    display: block;
    margin-top: auto;
  }
}
</style>
