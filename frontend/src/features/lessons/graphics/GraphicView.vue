<script setup lang="ts">
import type { Graphic } from '../lesson-types';
import BarsGraphic from './BarsGraphic.vue';
import TableGraphic from './TableGraphic.vue';
import ToggleGraphic from './ToggleGraphic.vue';

// A later ticket draws flow. Until then the alt text carries the result.
defineProps<{ graphic: Graphic; alt: string }>();
</script>

<template>
  <ToggleGraphic v-if="graphic.kind === 'toggle'" :graphic="graphic" />
  <TableGraphic v-else-if="graphic.kind === 'table'" :graphic="graphic" />
  <BarsGraphic v-else-if="graphic.kind === 'bars'" :graphic="graphic" :alt="alt" />
  <p v-else class="graphic-alt">{{ alt }}</p>
</template>
