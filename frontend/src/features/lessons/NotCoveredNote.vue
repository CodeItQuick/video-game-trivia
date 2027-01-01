<script setup lang="ts">
/**
QUIZ-1431. What a lesson leaves out, with a link when another lesson has it. It stands under
the fight on the page, or at the end of the one in the panel, on the colored ground.
*/
const { text, href = '', title = '', isOnCover = false } = defineProps<{
  text: string;
  href?: string;
  title?: string;
  isOnCover?: boolean;
}>();
const emit = defineEmits<{ follow: [] }>();
</script>

<template>
  <p class="lesson-not-covered text-(length:--type-sm)" :class="isOnCover ? 'lesson-not-covered--on-cover' : 'mt-3'">
    {{ text }}
    <a v-if="href" :href="href" class="underline" :class="{ 'text-accent': !isOnCover }" @click="emit('follow')">{{ title ? `Read “${title}”` : 'Read that lesson' }}</a>
  </p>
</template>

<style scoped>
.lesson-not-covered--on-cover {
  max-width: 44ch;
  margin-top: 26px;
  color: var(--cover-light);
  font-size: 1rem;
}
</style>
