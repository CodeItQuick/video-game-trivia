<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue';
import type { TruthCheck, Verdict } from './lesson-types';

// Every statement shows at once, unlike the stepped game and deck. A pick
// stamps the verdict and opens the paragraph that explains it. QUIZ-599.
const props = defineProps<{ checks: TruthCheck[]; paragraphs: string[] }>();
// QUIZ-672. The page keeps its Next button secondary until the game shows its finding.
const emit = defineEmits<{ finished: [done: boolean] }>();

const VERDICTS: Verdict[] = ['True', 'False', 'Partly'];
const STAMP: Record<Verdict, string> = {
  True: 'border-sage text-sage',
  False: 'border-rose text-rose',
  Partly: 'border-amber text-amber',
};
const RULE: Record<Verdict, string> = { True: 'border-sage', False: 'border-rose', Partly: 'border-amber' };

const list = useTemplateRef<HTMLElement>('list');
// QUIZ-704. One live region from the first render, so a screen reader hears every result.
const announcement = ref('');
const resultText = (index: number) =>
  (picks.value[index] === props.checks[index]!.verdict ? 'You called it.' : `You said ${picks.value[index]}.`);

const picks = ref<(Verdict | null)[]>(props.checks.map(() => null));
const right = computed(() => picks.value.filter((pick, index) => pick === props.checks[index]!.verdict).length);
const judged = computed(() => picks.value.filter(pick => pick !== null).length);
watch(judged, count => emit('finished', count === props.checks.length), { immediate: true });

const pick = (index: number, verdict: Verdict) => {
  if (picks.value[index] !== null) return;
  picks.value[index] = verdict;
  // Named by its number, so two results in the same words still change the region.
  announcement.value = `Statement ${index + 1}: ${props.checks[index]!.verdict}. ${resultText(index)}`;
  // QUIZ-701. The verdict buttons go, so the focus moves to the paragraph that explains the verdict.
  void nextTick(() => list.value?.children[index]?.querySelector<HTMLElement>('.truth-paragraph')?.focus());
};

const dotClass = (index: number) => {
  const chosen = picks.value[index];
  if (chosen === null) return 'border-border-control';
  return chosen === props.checks[index]!.verdict ? 'bg-sage border-sage' : 'bg-rose border-rose';
};
</script>

<template>
  <div class="truth-check">
    <p class="truth-announcement sr-only" role="status">{{ announcement }}</p>
    <div class="flex items-center gap-3 mb-4">
      <span class="text-sm font-semibold uppercase tracking-wide">True or false?</span>
      <span class="flex gap-1.5" aria-hidden="true">
        <span v-for="(_, index) in checks" :key="index" class="truth-dot w-3 h-3 rounded-full border-2" :class="dotClass(index)" />
      </span>
      <span v-if="judged" class="truth-tally text-sm ml-auto tabular-nums">{{ right }} of {{ judged }} right</span>
    </div>

    <ol ref="list" class="space-y-4">
      <li v-for="(check, index) in checks" :key="check.statement" class="truth-item border-l-4 pl-4" :class="picks[index] ? RULE[check.verdict] : 'border-border'">
        <div class="flex items-start gap-3">
          <p class="truth-statement font-heading text-lg flex-1">“{{ check.statement }}”</p>
          <span
            v-if="picks[index]"
            class="truth-stamp shrink-0 -rotate-6 border-2 rounded px-2 py-0.5 text-sm font-bold uppercase tracking-widest"
            :class="STAMP[check.verdict]"
          >{{ check.verdict }}</span>
        </div>
        <div v-if="!picks[index]" class="flex gap-2 mt-2">
          <button
            v-for="verdict in VERDICTS"
            :key="verdict"
            type="button"
            class="truth-choice px-3 py-1 rounded-full border border-border-control text-sm hover:bg-surface"
            @click="pick(index, verdict)"
          >
            {{ verdict }}
          </button>
        </div>
        <template v-else>
          <p class="truth-result text-sm mt-1">{{ resultText(index) }}</p>
          <p class="truth-paragraph mt-2" tabindex="-1">{{ paragraphs[index] }}</p>
        </template>
      </li>
    </ol>
  </div>
</template>
