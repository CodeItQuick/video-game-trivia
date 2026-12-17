<script setup lang="ts">
import { computed } from 'vue';
import type { TagMastery } from '../quizzes/statistics-types';

/**
The per-tag mastery map. QUIZ-076.

A score says how a sitting went, and a player has no reason to return for a
bigger one. A map says what is left, so the tags nobody has asked yet lead
the list and read as gaps rather than as a zero.

It renders for every quiz that has a bank, so it lives beside the per-quiz
panels rather than inside the nine copies of the tiered one.
*/
const properties = defineProps<{
  mastery: TagMastery[];
}>();

const untouched = computed(() => {
  const untouchedTags = properties.mastery.filter(tag => tag.untouched);
  return untouchedTags.length;
});
</script>

<template>
  <section v-if="mastery.length > 0" id="tag-mastery-map" class="bg-bg rounded-lg p-5">
    <h3 class="mt-0 mb-2 text-text-primary font-heading text-[1.3rem]">Your Mastery Map</h3>
    <p id="mastery-gap-count" class="mt-0 mb-4 text-[0.85rem] text-text-secondary">
      {{ untouched }} of {{ mastery.length }} topics not asked yet.
    </p>

    <div class="flex flex-wrap gap-2">
      <div
        v-for="tag in mastery"
        :id="`mastery-chip-${tag.tag}`"
        :key="tag.tag"
        class="flex items-center gap-[0.4rem] px-3 py-[0.3rem] rounded-full text-[0.8rem] font-medium"
        :class="tag.untouched
          ? 'border border-dashed border-border-control text-text-secondary'
          : 'bg-surface border border-border-control text-text-primary'"
      >
        <span :id="`mastery-name-${tag.tag}`">{{ tag.tag }}</span>
        <span v-if="tag.untouched">not asked yet</span>
        <span v-else>{{ tag.covered }}/{{ tag.questions }} seen</span>
      </div>
    </div>
  </section>
</template>
