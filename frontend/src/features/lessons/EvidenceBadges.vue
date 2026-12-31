<script setup lang="ts">
import { computed } from 'vue';
import { gradeClass } from '../../components/grade-class';
import type { LessonClaim } from './lesson-types';

// One badge for each claim: its grade, a label, and its first source. Opening
// a badge shows the boundary of the grade, from the ledger. QUIZ-602. The page never names the ledger. QUIZ-690.
// The grid aligns its items to the start, so an open badge does not stretch the one beside it. QUIZ-684.
const properties = defineProps<{ badges: { claimId: string; label: string }[]; claims: LessonClaim[] }>();

const rows = computed(() => {
  const badgeRows = properties.badges.flatMap(badge => {
    const claim = properties.claims.find(candidate => candidate.claimId === badge.claimId);
    return claim ? { ...badge, claim, source: claim.sources[0] } : [];
  });
  return badgeRows;
});
</script>

<template>
  <ul class="evidence-badges grid gap-2 sm:grid-cols-2 items-start">
    <li v-for="row in rows" :key="row.claimId" class="evidence-badge rounded border border-border-control">
      <details class="group">
        <summary class="cursor-pointer p-3 flex flex-wrap items-center gap-2">
          <!-- A flex summary hides the browser's own marker, so the badge draws one. -->
          <span class="badge-cue text-accent-text text-sm w-full order-last" aria-hidden="true">
            <span class="inline-block transition-transform group-open:rotate-90">▸</span> Why this grade
          </span>
          <span class="badge-grade px-2 py-0.5 rounded text-xs font-bold" :class="gradeClass(row.claim.grade)">{{ row.claim.grade }}</span>
          <span class="badge-label font-semibold">{{ row.label }}</span>
          <span v-if="row.source" class="badge-source text-sm w-full">
            {{ row.source.authors }}<template v-if="row.source.year">, {{ row.source.year }}</template>
          </span>
        </summary>
        <p class="badge-boundary text-sm px-3 pb-3">
          {{ row.claim.boundary || 'No limit is recorded for this grade.' }}
        </p>
      </details>
    </li>
  </ul>
</template>
