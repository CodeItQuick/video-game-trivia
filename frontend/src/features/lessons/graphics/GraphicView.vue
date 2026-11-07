<script setup lang="ts">
import type { Graphic } from '../lesson-types';

// Later tickets draw each kind. Until then the alt text carries the result.
defineProps<{ graphic: Graphic; alt: string }>();
</script>

<template>
  <p class="graphic-alt">{{ alt }}</p>
</template>
