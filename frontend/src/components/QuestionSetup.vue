<script setup lang="ts">
import { computed } from 'vue';
import { BLOCK_LABELS, setupParts } from '../../../domain/src/setup-parts';

/**
QUIZ-1344, QUIZ-1345. The facts before a question. A block of code, log or configuration, and a table, get their own box.
*/
const { setup } = defineProps<{ setup: string }>();

const parts = computed(() => setupParts(setup));
</script>

<template>
  <div class="question-setup">
    <template v-for="(part, index) in parts" :key="index">
      <p v-if="part.kind === 'text'">{{ part.text }}</p>
      <ol v-else-if="part.kind === 'list'" class="question-setup__list">
        <li v-for="(item, step) in part.items" :key="step">{{ item }}</li>
      </ol>
      <!-- A wide table or a long line scrolls inside its box, so a keyboard must reach the box. -->
      <div v-else-if="part.kind === 'table'" class="question-setup__box" role="region" tabindex="0" aria-label="Table">
        <table class="question-setup__table">
          <thead>
            <tr><th v-for="(name, column) in part.header" :key="column" scope="col">{{ name }}</th></tr>
          </thead>
          <tbody>
            <!-- The first cell names its row. -->
            <tr v-for="(row, line) in part.rows" :key="line">
              <component :is="column === 0 ? 'th' : 'td'" v-for="(cell, column) in row" :key="column" :scope="column === 0 ? 'row' : undefined">{{ cell }}</component>
            </tr>
          </tbody>
        </table>
      </div>
      <pre v-else class="question-setup__box question-setup__block" role="region" tabindex="0" :aria-label="BLOCK_LABELS[part.language]">{{ part.text }}</pre>
    </template>
  </div>
</template>
