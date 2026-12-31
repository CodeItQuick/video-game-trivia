<script setup lang="ts">
/**
QUIZ-719. The three button patterns of docs/design-system.md, each with a
focus ring, a 44 px touch target and a disabled state. An href makes it a
link, because a control that navigates is a link to a screen reader.
*/
const { variant = 'primary', href = '', disabled } = defineProps<{
  variant?: 'primary' | 'secondary' | 'text';
  href?: string;
  disabled?: boolean;
}>();
</script>

<template>
  <a v-if="href" :href="href" class="app-button" :class="`app-button--${variant}`"><slot /></a>
  <button v-else type="button" class="app-button" :class="`app-button--${variant}`" :disabled="disabled"><slot /></button>
</template>

<!-- :where() keeps each rule at the weight of one class, so a page can size
     or recolor its own button without an !important. -->
<style scoped>
:where(.app-button) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid transparent;
  font-family: var(--font-body);
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--duration-base) var(--ease-out),
    border-color var(--duration-base) var(--ease-out),
    color var(--duration-base) var(--ease-out);
}

/* QUIZ-1392. The ring measures 7.90:1 or more on the page and the surface. The
   offset leaves a gap, so it reads apart from a fill or an edge. */
:where(.app-button):focus-visible {
  outline: 3px solid var(--color-accent-hover);
  outline-offset: 3px;
}

:where(.app-button):disabled {
  cursor: default;
  opacity: 0.7;
}

:where(.app-button--primary, .app-button--secondary) {
  border-radius: var(--corner-full);
}

:where(.app-button--primary) {
  min-height: 50px;
  padding: 10px 26px;
  background-color: var(--color-accent);
  color: white;
}

:where(.app-button--primary):hover:not(:disabled) {
  background-color: var(--color-accent-hover);
}

:where(.app-button--secondary) {
  min-height: 48px;
  padding: 10px 20px;
  background-color: transparent;
  border: 1.5px solid var(--color-accent);
  color: var(--color-text-primary);
}

:where(.app-button--secondary):hover:not(:disabled) {
  background-color: var(--color-surface);
}

:where(.app-button--text) {
  min-height: 24px;
  padding: 4px 0;
  background: none;
  border: none;
  font-weight: inherit;
  color: inherit;
  text-decoration: underline;
}

@media (pointer: coarse) {
  :where(.app-button--text) {
    min-height: 44px;
  }
}
</style>
