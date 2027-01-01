<script setup lang="ts">
/**
QUIZ-1428. What the belief or the player has left. The words above the cells say it, so a
screen reader skips the cells. Those of the player empty from the left, toward the belief.
*/
import { computed } from 'vue';
import type { Life } from './fight';

const { name, life, isYours = false } = defineProps<{ name: string; life: Life; isYours?: boolean }>();

const cells = computed(() => {
  const list = Array.from({ length: life.full }, (_, place) => {
    const point = isYours ? life.full - 1 - place : place;
    return { point, isGone: point >= life.left, isJustGone: point >= life.left && point < life.before };
  });
  return list;
});
</script>

<template>
  <div class="fight-life" :class="{ 'fight-life--yours': isYours }">
    <p class="fight-life__words">
      <span>{{ name }}</span>
      <span>{{ life.left }} of {{ life.full }}</span>
    </p>
    <div class="fight-life__cells" aria-hidden="true">
      <span v-for="cell in cells" :key="cell.point" class="fight-life__cell" :class="{ 'fight-life__cell--gone': cell.isGone, 'fight-life__cell--now': cell.isJustGone }" />
    </div>
  </div>
</template>

<style scoped>
.fight-life {
  --cell: var(--cover-highlight);
  --cell-edge: var(--cover-mid);
}

.fight-life--yours {
  --cell: var(--cover-base);
  --cell-edge: var(--color-border);
}

.fight-life__words {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  font-size: 1rem;
  font-weight: 600;
}

.fight-life__cells {
  display: flex;
  gap: 4px;
  margin-top: 6px;
}

.fight-life__cell {
  flex: 1;
  height: 16px;
  border-radius: 4px;
  background-color: var(--cell);
}

.fight-life__cell--gone {
  background-color: transparent;
  box-shadow: inset 0 0 0 2px var(--cell-edge);
}

.fight-life__cell--now {
  animation: drain 500ms var(--ease-out) 250ms backwards;
}

.fight-life--yours .fight-life__cell--now {
  animation: ouch 600ms var(--ease-out) 350ms backwards;
}

@keyframes drain {
  from { background-color: white; box-shadow: none; }
}

@keyframes ouch {
  from { background-color: var(--color-incorrect); box-shadow: none; }
}

/* High contrast mode drops the color of a cell. */
@media (forced-colors: active) {
  .fight-life__cell {
    border: 1px solid;
    background-color: CanvasText;
    forced-color-adjust: none;
  }

  .fight-life__cell--gone {
    background-color: Canvas;
  }
}
</style>
