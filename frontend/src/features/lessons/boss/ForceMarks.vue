<script setup lang="ts">
/**
QUIZ-1428. One mark for each point that a hit counts. The name of the hit stands beside it.
*/
const { size } = defineProps<{ size: number }>();
</script>

<template>
  <span class="fight-marks" aria-hidden="true">
    <span v-for="mark in size" :key="mark" class="fight-marks__mark" />
  </span>
</template>

<style scoped>
.fight-marks {
  display: flex;
  gap: 4px;
}

.fight-marks__mark {
  width: 9px;
  height: var(--mark-height, 22px);
  border-radius: 3px;
  background-color: currentcolor;
}

/* High contrast mode drops the background. Two borders as wide as half a mark fill it with the color of the text. */
@media (forced-colors: active) {
  .fight-marks__mark {
    border: 4.5px solid;
  }
}
</style>
