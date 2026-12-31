<script setup lang="ts">
/**
QUIZ-1428. The face of the boss, drawn around 0,0, the point between its eyes.
*/
const EYES = [{ x: -28, tilt: 1 }, { x: 28, tilt: -1 }];
</script>

<template>
  <g class="fight-face">
    <g v-for="eye in EYES" :key="eye.x" :transform="`translate(${eye.x} 0)`">
      <circle r="24" fill="white" />
      <circle cy="3" r="11" class="fight-face__ink" />
      <circle cx="3.6" cy="-1.5" r="3" fill="white" />
      <!-- The lid is skin over the top of the eye, with the brow on its edge. -->
      <path d="M-25 1V-26H25V1Q0 -18 -25 1Z" fill="var(--cover-highlight)" :transform="`rotate(${eye.tilt * 12})`" />
      <path :d="`M-24 ${-2.4 - eye.tilt * 6}L24 ${-2.4 + eye.tilt * 6}`" class="fight-face__line" />
    </g>
    <path d="M-34 64Q6.8 76 34 50" class="fight-face__line" />
  </g>
</template>

<style scoped>
.fight-face__ink {
  fill: var(--color-text-primary);
}

.fight-face__line {
  fill: none;
  stroke: var(--color-text-primary);
  stroke-width: 7px;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
