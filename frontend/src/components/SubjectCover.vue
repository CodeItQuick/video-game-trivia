<script setup lang="ts">
/**
QUIZ-1394. The drawing of one subject. The name beside it says the same, so a
screen reader skips it.
*/
import { computed } from 'vue';
import { coverFor } from '../subject-covers';

const { subject } = defineProps<{ subject: string }>();

const cover = computed(() => coverFor(subject));
</script>

<template>
  <svg class="subject-cover" :class="`cover-${cover.family}`" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path
      v-for="(shape, index) in cover.shapes"
      :key="index"
      :d="shape.path"
      :fill="shape.lineWidth ? 'none' : `var(--cover-${shape.tone})`"
      :stroke="shape.lineWidth ? `var(--cover-${shape.tone})` : undefined"
      :stroke-width="shape.lineWidth"
    />
  </svg>
</template>

<style scoped>
.subject-cover {
  display: block;
  width: 100%;
  background-color: var(--cover-base);
}
</style>
