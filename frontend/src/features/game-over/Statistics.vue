<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import type { StatisticsData } from '../../quizzes/statistics-types';
import { quizDefinitionFor } from '../../quiz-registry/quiz-registry';
import TagMasteryMap from '../../components/TagMasteryMap.vue';
import BeliefAudit from '../../components/BeliefAudit.vue';

const props = defineProps<{
  show: boolean;
  sessionId: string;
  hostAddress: string;
  questionerType: string;
}>();

const emit = defineEmits<{
  close: [];
}>();

const stats = ref<StatisticsData | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);

const quizDefinition = computed(() => quizDefinitionFor(props.questionerType));

const fetchStatistics = async () => {
  error.value = null;
  try {
    loading.value = true;
    const response = await fetch(`${props.hostAddress}/api/statistics?session_id=${props.sessionId}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    stats.value = await response.json();
  } catch (e) {
    error.value = 'Failed to load statistics. Please try again.';
  } finally {
    loading.value = false;
  }
};

watch(() => props.show, (newValue) => {
  if (newValue) {
    fetchStatistics();
  }
}, { immediate: true });

// Native <dialog> carries the four things this modal used to lack: a focus
// trap, Escape to dismiss, an inert background and focus restored to the
// trigger. jsdom implements none of the API, so every call is optional and the
// real behaviour is covered in e2e.
const dialog = ref<HTMLDialogElement | null>(null);

watch(() => props.show, async (show) => {
  await nextTick();
  const el = dialog.value;
  if (!el) return;
  if (show && !el.open) el.showModal?.();
  if (!show && el.open) el.close?.();
});

// Escape and any other native dismissal route back through the parent's state.
// Guarded on props.show so closing from the parent does not emit a second time.
const closeFromNative = () => {
  if (props.show) emit('close');
};

// On a <dialog> the backdrop is the element itself, so a click that lands on
// it rather than on the content is a click outside.
const closeFromBackdrop = (event: MouseEvent) => {
  if (event.target === dialog.value) emit('close');
};
</script>

<template>
  <dialog
    ref="dialog"
    id="statistics-overlay"
    aria-labelledby="statistics-title"
    class="hidden open:flex fixed inset-0 m-0 w-full h-full max-w-none max-h-none items-center justify-center border-0 bg-transparent p-4 backdrop:bg-black/80"
    @close="closeFromNative"
    @click="closeFromBackdrop"
  >
    <div
      v-if="show"
      id="statistics-modal"
      class="bg-[#1a1a2e] rounded-xl p-8 max-w-[800px] w-full max-h-[90vh] overflow-y-auto overscroll-contain relative shadow-[0_4px_20px_rgba(0,0,0,0.5)] text-white [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-white/5 [&::-webkit-scrollbar-track]:rounded [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb:hover]:bg-white/30"
      @click.stop
    >
      <button
        id="close-button"
        class="absolute top-4 right-4 bg-white/10 hover:bg-white/20 border-none text-white text-2xl w-10 h-10 rounded-full cursor-pointer transition-colors duration-200"
        aria-label="Close"
        @click="emit('close')"
      ><span aria-hidden="true">✕</span></button>

      <h2 id="statistics-title" class="mt-0 mb-6 text-[#61dafb] text-2xl">📊 Performance Statistics</h2>

      <div v-if="loading" class="text-center p-8 text-[#ccc]">Loading statistics...</div>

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
        <section v-if="stats.netMmr !== undefined" class="bg-white/5 rounded-lg p-5">
          <h3 class="mt-0 mb-4 text-white text-[1.3rem]">🎯 Branch progress</h3>
          <div
            :id="stats.netMmr >= 0 ? 'net-mmr-positive' : 'net-mmr-negative'"
            class="text-[1.75rem] font-bold tabular-nums"
            :class="stats.netMmr >= 0 ? 'text-[#68d391]' : 'text-[#fc8181]'"
          >
            {{ stats.netMmr >= 0 ? '+' : '' }}{{ stats.netMmr }}
          </div>
          <p class="text-[0.8rem] text-[#a0aec0] mt-1">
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
