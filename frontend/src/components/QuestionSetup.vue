<script setup lang="ts">
import { computed } from 'vue';
import { BLOCK_LABELS, setupParts } from '../../../domain/src/setup-parts';

/**
QUIZ-1344. The facts before a question, with each block of code, log or configuration in its own box.
*/
const { setup } = defineProps<{ setup: string }>();

const parts = computed(() => setupParts(setup));
</script>

<template>
  <div class="question-setup">
    <template v-for="(part, index) in parts" :key="index">
      <p v-if="part.kind === 'text'">{{ part.text }}</p>
      <!-- A long line scrolls inside the box, so a keyboard must reach the box. -->
      <pre v-else class="question-setup__block" role="region" tabindex="0" :aria-label="BLOCK_LABELS[part.language]">{{ part.text }}</pre>
    </template>
  </div>
</template>
