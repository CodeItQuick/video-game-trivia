<script setup lang="ts">
/**
QUIZ-1407. The colored panel that Bet, Play and Decide fill, in the colors of the
subject. docs/design/lessons.md. Its style is not scoped, because the screens and the
toys inside it use these classes:
- `lesson-panel--split` on the panel: 500 px of color at the left, and the rest at the right
- `lesson-panel__side` and `lesson-panel__paper`: the colored side and the white side of a split
- `panel-button` and `panel-button--outlined` on an AppButton: a pill on the colored ground
- `panel-skip` on a text AppButton: `Show me the answer`
*/
import { computed } from 'vue';
import { coverFor } from '../../../subject-covers';
import type { LessonView } from '../lesson-types';

const { lesson } = defineProps<{ lesson: LessonView }>();

const family = computed(() => {
  const subject = lesson.branchId ?? '';
  const cover = coverFor(subject);
  return cover.family;
});
</script>

<template>
  <section class="lesson-panel" :class="`cover-${family}`">
    <slot />
  </section>
</template>

<style>
.lesson-panel {
  --panel-ring: white;

  display: flex;
  flex-direction: column;
  min-height: calc(100dvh - 8.5rem - 1px);
  overflow: hidden;
  border-radius: var(--corner-xl);
  background-color: var(--cover-base);
  color: white;
  font-size: 1.125rem;
  line-height: 1.5;
}

/* The ring of the page is a blue that disappears on the colored ground. */
.lesson-panel :focus-visible {
  outline: 3px solid var(--panel-ring);
  outline-offset: 3px;
}

/* A white side reaches two corners, so the panel under it is white too. */
.lesson-panel--split {
  background-color: var(--color-bg);
}

.lesson-panel__side {
  display: flex;
  flex-direction: column;
  padding: 40px 36px 0;
  background-color: var(--cover-base);
}

.lesson-panel__paper {
  --panel-ring: var(--color-accent-hover);

  flex: 1;
  padding: 40px 56px;
  background-color: var(--color-bg);
  color: var(--color-text-primary);
}

.panel-button {
  min-height: 54px;
  padding: 12px 30px;
  font-size: 1.125rem;
}

/* Each color covers `:hover` too, so a tap on a phone leaves no hover color behind. */
.lesson-panel .panel-button,
.lesson-panel .panel-button:hover:not(:disabled) {
  background-color: var(--cover-highlight);
  color: var(--color-text-primary);
}

.lesson-panel__paper .panel-button,
.lesson-panel__paper .panel-button:hover:not(:disabled) {
  background-color: var(--color-accent);
  color: white;
}

.lesson-panel .panel-button--outlined,
.lesson-panel .panel-button--outlined:hover:not(:disabled) {
  border: 1.5px solid currentcolor;
  background-color: transparent;
  color: inherit;
}

@media (hover: hover) {
  .lesson-panel .panel-button:hover:not(:disabled) {
    background-color: white;
  }

  .lesson-panel__paper .panel-button:hover:not(:disabled) {
    background-color: var(--color-accent-hover);
  }

  .lesson-panel .panel-button--outlined:hover:not(:disabled) {
    background-color: var(--cover-mid);
  }

  .lesson-panel__paper .panel-button--outlined:hover:not(:disabled) {
    background-color: var(--color-surface);
  }
}

.panel-skip {
  align-self: flex-start;
  font-size: 1rem;
}

@media (min-width: 1024px) {
  .lesson-panel--split {
    display: grid;
    grid-template-columns: 500px 1fr;
  }
}

/* One column that runs to both edges of the screen. The panel takes back the
   padding of the page, and `main` clips the width of a scroll bar. */
@media (max-width: 1023px) {
  main:has(.lesson-panel) {
    overflow-x: clip;
  }

  .lesson-panel {
    min-height: calc(100dvh - 4.5rem);
    margin: -2rem calc(50% - 50vw);
    border-radius: 0;
    font-size: 1.0625rem;
  }

  .lesson-panel__side {
    padding: 24px 24px 28px;
  }

  .lesson-panel__paper {
    padding: 24px 24px 28px;
  }

  .panel-button {
    width: 100%;
  }
}
</style>
