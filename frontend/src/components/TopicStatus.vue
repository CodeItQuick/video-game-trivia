<script setup lang="ts">
import { TOPIC_STATE_WORDS, type TopicState } from '../progress';

/**
QUIZ-1134. A topic's state as an icon and a word, so it never rests on color
alone: an empty ring, a half ring, or a check.
*/
defineProps<{ state: TopicState }>();
</script>

<template>
  <span class="topic-status inline-flex items-center gap-1.5 text-(length:--type-sm)" :class="`topic-status--${state}`">
    <svg v-if="state === 'not-started'" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="2" />
    </svg>
    <svg v-else-if="state === 'in-progress'" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="2" />
      <path d="M8 1.5a6.5 6.5 0 010 13z" fill="currentColor" />
    </svg>
    <svg v-else width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="8" fill="currentColor" />
      <path d="M4.5 8.5l2.5 2.5 4.5-5.5" fill="none" stroke="var(--color-surface)" stroke-width="2" />
    </svg>
    <span class="topic-status__word">{{ TOPIC_STATE_WORDS[state] }}</span>
  </span>
</template>

<style scoped>
.topic-status--not-started { color: var(--color-text-secondary); }
.topic-status--in-progress,
.topic-status--complete { color: var(--color-accent-text); }
</style>
