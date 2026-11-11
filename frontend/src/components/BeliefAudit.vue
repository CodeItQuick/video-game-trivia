<script setup lang="ts">
import type { BeliefEntry } from '../quizzes/statistics-types';

/**
 * The belief audit. QUIZ-082.
 *
 * An LLM reproduces folklore as fluently as findings, so being confident is
 * not being right. This names the questions where the answer the player picked
 * is the belief the research does not support, and what was measured instead.
 *
 * An empty audit says so out loud. A blank panel would read as a missing
 * feature rather than as a clean run.
 */
defineProps<{
  entries: BeliefEntry[];
}>();
</script>

<template>
  <section id="belief-audit" class="bg-bg rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-text-primary font-heading text-[1.3rem]">Your Belief Audit</h3>

    <p v-if="entries.length === 0" id="belief-audit-clean" class="m-0 text-[0.95rem] text-text-secondary">
      None of the answers you got wrong were the folklore ones. Whatever you missed here, you
      missed it on the evidence rather than on the myth.
    </p>

    <div v-else class="flex flex-col gap-4">
      <div
        v-for="entry in entries"
        :key="entry.question + entry.folklore"
        class="border-l-2 border-amber pl-4"
      >
        <p class="m-0 text-[0.8rem] text-text-secondary">{{ entry.question }}</p>
        <p class="mt-1 mb-0 text-[0.95rem] text-amber">{{ entry.folklore }}</p>
        <p v-if="entry.measuredInstead" class="mt-1 mb-0 text-[0.9rem] text-sage-hover">
          What was measured: {{ entry.measuredInstead }}
        </p>
        <ul v-if="entry.sources.length" class="mt-2 mb-0 pl-4 list-disc">
          <li v-for="source in entry.sources" :key="source.n" class="text-[0.8rem] text-text-secondary">
            <a :href="source.url" target="_blank" rel="noopener" class="underline">{{ source.title }}</a>
            <span v-if="source.year"> ({{ source.year }})</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
