<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { Graphic } from '../lesson-types';

// Tap a card, then tap a bin: no drag, so it works on a phone and with a
// keyboard. A placed card shows whether the bin is right, and its result. QUIZ-601.
const props = defineProps<{ graphic: Extract<Graphic, { kind: 'lineup' }> }>();
// QUIZ-672. The page keeps its Next button secondary until the game shows its finding.
const emit = defineEmits<{ finished: [done: boolean] }>();

const selected = ref<number | null>(null);
const placed = ref<(number | null)[]>(props.graphic.cards.map(() => null));

const waiting = computed(() => props.graphic.cards.map((card, index) => ({ card, index })).filter(({ index }) => placed.value[index] === null));
const right = computed(() => placed.value.filter((bin, index) => bin === props.graphic.cards[index]!.bin).length);
const placedCount = computed(() => placed.value.filter(bin => bin !== null).length);
watch(waiting, cards => emit('finished', cards.length === 0), { immediate: true });
const tally = computed(() => `Score: ${right.value} of ${props.graphic.cards.length}.`);
// QUIZ-704. One live region from the first render, so a screen reader hears every result.
const announcement = ref('');
// QUIZ-686. The bin buttons sit in one row under the tray at every width, one column for each bin, so the
// selected card and every bin are in view together. The placed cards go below them, in the same columns from sm up.
const binColumns = computed(() => ({ '--bin-columns': `repeat(${props.graphic.bins.length}, minmax(0, 1fr))` }));
const inBin = (bin: number) => props.graphic.cards.filter((_, index) => placed.value[index] === bin);

const place = (bin: number) => {
  if (selected.value === null) {return;}
  const card = props.graphic.cards[selected.value]!;
  placed.value[selected.value] = bin;
  selected.value = null;
  const result = card.bin === bin ? 'right' : `wrong, it belongs in ${props.graphic.bins[card.bin]}`;
  announcement.value = `${card.label}: ${result}.${waiting.value.length ? '' : ` ${tally.value}`}`;
};
</script>

<template>
  <div class="lineup-graphic rounded-(--corner-lg) border border-border bg-surface p-4">
    <p class="lineup-announcement sr-only" role="status">{{ announcement }}</p>
    <p class="mb-3">{{ graphic.prompt }}</p>

    <ul v-if="waiting.length" class="lineup-tray flex flex-wrap gap-2 mb-4">
      <li v-for="{ card, index } in waiting" :key="card.label">
        <button
          type="button"
          class="lineup-card press-feedback px-3 py-2 rounded border-2 text-left"
          :class="selected === index ? 'border-sage bg-surface font-semibold' : 'border-border-control border-dashed hover:bg-bg'"
          :aria-pressed="selected === index"
          @click="selected = index"
        >
          {{ card.label }}
        </button>
      </li>
    </ul>
    <p v-else class="lineup-tally font-semibold mb-4">{{ tally }}</p>

    <div class="lineup-bins grid grid-cols-(--bin-columns) gap-3 mb-3" :style="binColumns">
      <button
        v-for="(bin, binIndex) in graphic.bins"
        :key="bin"
        type="button"
        class="lineup-bin-target press-feedback rounded-(--corner-md) border border-border-control p-3 text-left font-semibold hover:bg-bg"
        :class="selected !== null ? 'text-sage-text underline' : ''"
        @click="place(binIndex)"
      >
        {{ bin }}
      </button>
    </div>
    <div class="grid gap-3 sm:grid-cols-(--bin-columns)" :style="binColumns">
      <section
        v-for="(bin, binIndex) in graphic.bins"
        :key="bin"
        class="lineup-bin"
        :class="{ 'hidden sm:block': !inBin(binIndex).length }"
      >
        <p class="text-sm font-semibold mb-1 sm:hidden">{{ bin }}</p>
        <div v-for="card in inBin(binIndex)" :key="card.label" class="lineup-placed text-sm mb-2 border-l-4 pl-2" :class="card.bin === binIndex ? 'border-correct' : 'border-incorrect'">
          <p class="font-semibold">{{ card.label }}</p>
          <p v-if="card.bin !== binIndex" class="lineup-belongs text-incorrect">Belongs in: {{ graphic.bins[card.bin] }}</p>
          <p class="lineup-result">{{ card.result }}</p>
        </div>
      </section>
    </div>
    <p v-if="placedCount && waiting.length" class="text-sm mt-2 tabular-nums">{{ placedCount }} of {{ graphic.cards.length }} placed.</p>
  </div>
</template>
