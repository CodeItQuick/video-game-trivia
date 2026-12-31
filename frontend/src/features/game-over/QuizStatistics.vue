<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import type { StatisticsData } from '../../quizzes/statistics-types';
import { quizDefinitionFor } from '../../quiz-registry/quiz-registry';
import TagMasteryMap from '../../components/TagMasteryMap.vue';
import BeliefAudit from '../../components/BeliefAudit.vue';
import absentValues from '../../absent.json';

const { absent } = absentValues;

const properties = defineProps<{
  show: boolean;
  sessionId: string;
  hostAddress: string;
  questionerType: string;
}>();

const emit = defineEmits<{
  close: [];
}>();

const stats = ref<StatisticsData>();
const loading = ref(true);
const error = ref<string>();

const quizDefinition = computed(() => {
  const definition = quizDefinitionFor(properties.questionerType);
  return definition;
});

const fetchStatistics = async () => {
  error.value = undefined;
  try {
    loading.value = true;
    const statisticsUrl = `${properties.hostAddress}/api/statistics?session_id=${properties.sessionId}`;
    const response = await fetch(statisticsUrl);
    if (!response.ok) {
      const serverError = `Server error: ${response.status}`;
      throw new Error(serverError);
    }
    stats.value = await response.json();
  } catch {
    error.value = 'Failed to load statistics. Please try again.';
  } finally {
    loading.value = false;
  }
};

watch(() => properties.show, (newValue) => {
  if (newValue) {
    fetchStatistics();
  }
}, { immediate: true });

// Native <dialog> carries the four things this modal used to lack: a focus
// trap, Escape to dismiss, an inert background and focus restored to the
// trigger. jsdom implements none of the API, so every call is optional and the
// real behaviour is covered in e2e.
const dialog = ref<HTMLDialogElement | null>(absent);

watch(() => properties.show, async (show) => {
  await nextTick();
  const element = dialog.value;
  if (!element) {return;}
  if (show && !element.open) {element.showModal?.();}
  if (!show && element.open) {element.close?.();}
});

// Escape and any other native dismissal route back through the parent's state.
// Guarded on properties.show so closing from the parent does not emit a second time.
const closeFromNative = () => {
  if (properties.show) {emit('close');}
};

// On a <dialog> the backdrop is the element itself, so a click that lands on
// it rather than on the content is a click outside.
const closeFromBackdrop = (event: MouseEvent) => {
  if (event.target === dialog.value) {emit('close');}
};
</script>

<template>
  <dialog
    id="statistics-overlay"
    ref="dialog"
    aria-labelledby="statistics-title"
    class="hidden open:flex fixed inset-0 m-0 w-full h-full max-w-none max-h-none items-center justify-center border-0 bg-transparent p-4 backdrop:bg-black/50"
    @close="closeFromNative"
    @click="closeFromBackdrop"
  >
    <div
      v-if="show"
      id="statistics-modal"
      class="bg-surface border border-border rounded-xl p-8 max-w-[800px] w-full max-h-[90vh] overflow-y-auto overscroll-contain relative shadow-[0_4px_20px_rgba(0,0,0,0.15)] text-text-primary [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-bg [&::-webkit-scrollbar-track]:rounded [&::-webkit-scrollbar-thumb]:bg-border-control [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb:hover]:bg-text-secondary"
      @click.stop
    >
      <button
        id="close-button"
        class="absolute top-4 right-4 bg-border hover:bg-border-control border-none text-text-primary text-2xl w-10 h-10 rounded-full cursor-pointer transition-colors duration-200"
        aria-label="Close"
        @click="emit('close')"
      >
        <span aria-hidden="true">✕</span>
      </button>

      <!-- QUIZ-632. Light surface and app tokens, so the dialog reads as the
           same product as the screen behind it. -->
      <h2 id="statistics-title" class="mt-0 mb-6 text-text-primary font-heading text-2xl">Performance Statistics</h2>

      <div v-if="loading" class="text-center p-8 text-text-secondary">Loading statistics...</div>

      <div v-else-if="error" class="error-banner">
        <span>{{ error }}</span>
        <button
          type="button"
          class="error-dismiss"
          @click="fetchStatistics"
        >
          Retry
        </button>
      </div>

      <div v-else-if="stats" class="flex flex-col gap-8">
        <component :is="quizDefinition.statisticsComponent" :stats="stats" />
        <!-- QUIZ-149. What this sitting is worth on its branch. One section for
             every quiz, for the same reason the mastery map is: the alternative
             is a fourth tile in each of the fourteen panels below.
             It is not the MMR figure in the panel above. That one is the
             movement in the player's own MMR, which halves a penalty; this is
             the question's face value, added when right and subtracted when
             wrong. -->
        <section v-if="stats.netMmr !== undefined" class="bg-bg rounded-lg p-5">
          <h3 class="mt-0 mb-4 text-text-primary font-heading text-[1.3rem]">Subject progress</h3>
          <div
            :id="stats.netMmr >= 0 ? 'net-mmr-positive' : 'net-mmr-negative'"
            class="text-[1.75rem] font-bold tabular-nums"
            :class="stats.netMmr >= 0 ? 'text-accent-hover' : 'text-error-text'"
          >
            {{ stats.netMmr >= 0 ? '+' : '' }}{{ stats.netMmr }}
          </div>
          <p class="text-[0.8rem] text-text-secondary mt-1">
            This quiz moves your progress on the track by this much. A right answer adds what the question is worth. A wrong one subtracts it.
          </p>
        </section>
        <!-- QUIZ-076. One map for every quiz with a bank, rather than a tenth
             section in each of the nine tiered panels. -->
        <TagMasteryMap v-if="stats.tagMastery" :mastery="stats.tagMastery" />
        <!-- QUIZ-082. Absent for a bank that cites no research; an empty list
             is a clean run and says so. -->
        <BeliefAudit v-if="stats.beliefAudit" :entries="stats.beliefAudit" />
      </div>
    </div>
  </dialog>
</template>
