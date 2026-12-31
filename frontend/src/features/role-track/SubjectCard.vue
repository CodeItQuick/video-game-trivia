<script setup lang="ts">
/**
QUIZ-1397. One subject on a shelf. The whole card is one link, so nothing inside
it is a link or a button. QUIZ-1398: it opens the subject in the panel.
*/
import { computed } from 'vue';
import SubjectCover from '../../components/SubjectCover.vue';
import { subjectStatus } from '../../progress';
import { coverFor } from '../../subject-covers';
import type { TrackBranch } from './track-branch';

const { branch, isNextStep, isOpen } = defineProps<{
  branch: TrackBranch;
  isNextStep: boolean;
  isOpen: boolean;
}>();

const emit = defineEmits<{ open: [] }>();

const family = computed(() => coverFor(branch.id).family);
const share = computed(() => (branch.lessonsCompleted / branch.lessonCount) * 100);
</script>

<template>
  <li
    :id="`branch-${branch.id}`"
    class="branch"
    :class="[`cover-${family}`, {
      'branch--unbuilt': !branch.built,
      'branch--complete': branch.progress?.complete,
      'branch--next': isNextStep,
    }]"
  >
    <!-- The page moves the scroll and the focus itself. The browser's own jump to
         the panel would take the focus off its heading. -->
    <a
      class="branch__link"
      href="#featured"
      :aria-current="isOpen ? 'true' : undefined"
      @click.prevent="emit('open')"
    >
      <SubjectCover
        class="branch__cover"
        :subject="branch.id"
      />
      <h3 class="branch__label">{{ branch.label }}</h3>
      <p class="branch__status">{{ subjectStatus(branch) }}</p>
      <!-- QUIZ-953. Said in words, so the lock is not an icon alone. -->
      <span
        v-if="branch.locked"
        class="chip"
      >Subscribers only</span>
      <!-- The status above says the same in words. -->
      <span
        v-if="branch.lessonsCompleted > 0"
        class="branch__bar"
        aria-hidden="true"
      ><span
        class="branch__bar-done"
        :style="{ width: `${share}%` }"
      /></span>
    </a>
  </li>
</template>

<style scoped>
.branch__link {
  display: block;
  color: inherit;
  text-decoration: none;
  font-family: var(--font-body);
}

.branch__link:hover .branch__label {
  text-decoration: underline;
}

.branch__link:focus-visible {
  outline: 3px solid var(--color-accent-hover);
  outline-offset: 3px;
  border-radius: var(--corner-lg);
}

.branch__cover {
  border-radius: var(--corner-lg);
}

.branch__link[aria-current] .branch__cover {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
}

/* The global rule for reduced motion only makes a move instant, so the move itself
   is inside this query. */
@media (prefers-reduced-motion: no-preference) {
  .branch__cover {
    transition: transform 260ms var(--ease-out);
  }

  .branch__link:hover .branch__cover {
    transform: translateY(-4px);
  }
}

.branch__label {
  margin: 12px 0 2px;
  font-family: var(--font-heading);
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.01em;
}

.branch__status {
  color: var(--color-text-secondary);
}

.chip {
  display: inline-block;
  margin-top: 6px;
  padding: 2px 8px;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--corner-sm);
  /* QUIZ-668. 12 px, the floor for a state the player reads. */
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
}

.branch__bar {
  display: block;
  height: 4px;
  margin-top: 10px;
  overflow: hidden;
  background-color: var(--color-border);
  border-radius: var(--corner-full);
}

.branch__bar-done {
  display: block;
  height: 100%;
  background-color: var(--cover-base);
  border-radius: var(--corner-full);
}
</style>
