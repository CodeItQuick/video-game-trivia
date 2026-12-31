<script setup lang="ts">
/**
QUIZ-1428. The boss: a bar chart whose tallest bar has a face.
*/
import { computed } from 'vue';
import BossFace from './BossFace.vue';
import { CANVAS, type BossShape } from './bosses';

const { shape, subject } = defineProps<{ shape: BossShape; subject: string }>();

const FACE_BELOW_TOP = 92;

const facePlace = computed(() => {
  const { x, width, height } = shape.face;
  const middle = x + width / 2;
  const eyeLevel = CANVAS.height - height + FACE_BELOW_TOP;
  return `translate(${middle} ${eyeLevel})`;
});
const label = computed(() => `The boss, built from the cover of ${subject}. It looks sure of itself.`);
</script>

<template>
  <svg class="fight-boss" :viewBox="`0 0 ${CANVAS.width} ${CANVAS.height}`" role="img" :aria-label="label">
    <rect
      v-for="bar in shape.bars"
      :key="bar.x"
      :x="bar.x"
      :y="CANVAS.height - bar.height"
      :width="bar.width"
      :height="bar.height"
      :fill="`var(--cover-${bar.tone})`"
    />
    <g>
      <rect
        :x="shape.face.x"
        :y="CANVAS.height - shape.face.height"
        :width="shape.face.width"
        :height="shape.face.height"
        rx="6"
        fill="var(--cover-highlight)"
      />
      <g :transform="facePlace">
        <BossFace />
      </g>
    </g>
  </svg>
</template>

<style scoped>
.fight-boss {
  display: block;
  width: 100%;
  max-width: 520px;
  margin: 0 auto;
  overflow: visible;
}
</style>
