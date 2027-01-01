<script setup lang="ts">
/**
QUIZ-1428, QUIZ-1429. The face of the boss, drawn around 0,0, the point between its eyes.
`--look-x` and `--look-y` move its pupils.
*/
import type { BossMood } from './boss-mood';

const { mood } = defineProps<{ mood: BossMood }>();

// `tilt` turns the brow and the lid of an eye down toward the nose.
const EYES = [{ x: -28, tilt: 1 }, { x: 28, tilt: -1 }];
</script>

<template>
  <g class="fight-face">
    <g v-for="eye in EYES" :key="eye.x" :transform="`translate(${eye.x} 0)`">
      <path v-if="mood === 'out'" d="M-13.2 -13.2L13.2 13.2M13.2 -13.2L-13.2 13.2" class="fight-face__line" />
      <path v-else-if="mood === 'hurt'" d="M-13.2 -13.2L13.2 0L-13.2 13.2" class="fight-face__line" :transform="`scale(${eye.tilt} 1)`" />
      <path v-else-if="mood === 'laughs'" d="M-17.2 7.9Q0 -19.8 17.2 7.9" class="fight-face__line" />
      <template v-else>
        <circle r="24" fill="white" />
        <g class="fight-face__pupil">
          <circle cy="3" r="11" class="fight-face__ink" />
          <circle cx="3.6" cy="-1.5" r="3" fill="white" />
        </g>
        <path v-if="mood === 'worried'" :d="`M-24 ${-32.4 + eye.tilt * 7.2}L24 ${-32.4 - eye.tilt * 7.2}`" class="fight-face__line" />
        <template v-else>
          <!-- The lid is skin over the top of the eye, with the brow on its edge. -->
          <path d="M-25 1V-26H25V1Q0 -18 -25 1Z" fill="var(--cover-highlight)" :transform="`rotate(${eye.tilt * 12})`" />
          <path :d="`M-24 ${-2.4 - eye.tilt * 6}L24 ${-2.4 + eye.tilt * 6}`" class="fight-face__line" />
        </template>
      </template>
    </g>

    <path v-if="mood === 'smug'" d="M-34 64Q6.8 76 34 50" class="fight-face__line" />
    <path v-else-if="mood === 'worried'" d="M-34 68q8.5 -14 17 0t17 0t17 0t17 0" class="fight-face__line" />
    <ellipse v-else-if="mood === 'hurt'" cy="66" rx="18.7" ry="17" class="fight-face__ink" />
    <template v-else-if="mood === 'laughs'">
      <path d="M-34 52H34Q27.2 96 0 96T-34 52Z" class="fight-face__ink" />
      <path d="M-17 86Q0 68 17 86Q0 98 -17 86Z" fill="white" />
    </template>
    <template v-else>
      <path d="M-27.2 66H27.2" class="fight-face__line" />
      <path d="M3.4 68V82a10 10 0 0 0 20 0V68" class="fight-face__line fight-face__tongue" />
    </template>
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

.fight-face__tongue {
  fill: white;
  stroke-width: 6px;
}

.fight-face__pupil {
  transform: translate(var(--look-x, 0), var(--look-y, 0));
  transition: transform var(--duration-base) var(--ease-out);
}
</style>
