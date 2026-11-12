<script setup lang="ts">
/**
 * QUIZ-719. The three button patterns of docs/design-system.md, each with a
 * focus ring, a 44 px touch target and a disabled state. An href makes it a
 * link, because a control that navigates is a link to a screen reader.
 */
withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'text';
  href?: string;
  disabled?: boolean;
}>(), { variant: 'primary', href: undefined });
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
  padding: 10px 24px;
  border: 1px solid transparent;
  border-radius: var(--corner-md);
  font-family: var(--font-body);
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--duration-base) var(--ease-out),
    border-color var(--duration-base) var(--ease-out),
    color var(--duration-base) var(--ease-out);
}

/* The ring is text-primary, which measures 15:1 or more on the page and the
   surface. The offset puts it on the page, not on a sage fill. */
:where(.app-button):focus-visible {
  outline: 2px solid var(--color-text-primary);
  outline-offset: 2px;
}

:where(.app-button):disabled {
  cursor: default;
  opacity: 0.7;
}

:where(.app-button--primary, .app-button--secondary) {
  min-height: 44px;
}

:where(.app-button--primary) {
  background-color: var(--color-sage);
  color: white;
}

:where(.app-button--primary):hover:not(:disabled) {
  background-color: var(--color-sage-hover);
}

:where(.app-button--secondary) {
  background-color: var(--color-surface);
  border-color: var(--color-border-control);
  color: var(--color-text-primary);
}

:where(.app-button--secondary):hover:not(:disabled) {
  background-color: var(--color-bg);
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
