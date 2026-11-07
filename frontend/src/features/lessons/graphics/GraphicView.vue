<script setup lang="ts">
import type { Graphic } from '../lesson-types';
import TableGraphic from './TableGraphic.vue';
import ToggleGraphic from './ToggleGraphic.vue';

// Later tickets draw the other kinds. Until then the alt text carries the result.
defineProps<{ graphic: Graphic; alt: string }>();
</script>

<template>
  <ToggleGraphic v-if="graphic.kind === 'toggle'" :graphic="graphic" />
  <TableGraphic v-else-if="graphic.kind === 'table'" :graphic="graphic" />
  <p v-else class="graphic-alt">{{ alt }}</p>
</template>
