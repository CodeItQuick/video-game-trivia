<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue';
import type { ShipIt, ShipItOption } from './lesson-types';

// QUIZ-727. `scenario` poses the question alone, to open a lesson. `payoff` recalls it above the options.
const properties = defineProps<{ shipIt: ShipIt; part?: 'scenario' | 'payoff' }>();
// QUIZ-672. The page keeps its Next button secondary until the game shows its finding.
const emit = defineEmits<{ finished: [done: boolean] }>();

// Sorted, so the answer does not sit in one fixed place. QUIZ-606.
const byText = (first: ShipItOption, second: ShipItOption) => first.text.localeCompare(second.text);
const options = computed(() => {
  const sortedOptions = [...properties.shipIt.options];
  sortedOptions.sort(byText);
  return sortedOptions;
});
const list = useTemplateRef<HTMLElement>('list');
// QUIZ-704. One live region from the first render, so a screen reader hears every result.
const announcement = ref('');
const ruledOut = ref<string[]>([]);
const shipped = ref(false);
watch(shipped, done => {
  emit('finished', done);
}, { immediate: true });

const isAnswer = (option: ShipItOption) => !option.claimId;

const pick = (option: ShipItOption) => {
  const isSettled = shipped.value || ruledOut.value.includes(option.text);
  if (isSettled) {return;}
  if (isAnswer(option)) {shipped.value = true;}
  else {ruledOut.value.push(option.text);}
  announcement.value = shipped.value ? resultText.value : `Wrong call: ${option.text}`;
  // QUIZ-701. A picked option is disabled and loses the focus, so the focus moves to the feedback the pick opened.
  const item = options.value.indexOf(option);
  void nextTick(() => {
    const feedback = list.value?.children[item]?.querySelector<HTMLElement>('.ship-it-feedback');
    feedback?.focus();
  });
};

const resultText = computed(() => `Shipped, after ${ruledOut.value.length} wrong ${ruledOut.value.length === 1 ? 'call' : 'calls'}.`);

const showsFeedback = (option: ShipItOption) =>
  ruledOut.value.includes(option.text) || (shipped.value && isAnswer(option));
</script>

<template>
  <section class="ship-it mb-6 rounded-(--corner-lg) border border-border bg-surface p-4">
    <h2 class="text-xl font-semibold mb-2">{{ shipIt.heading }}</h2>
    <p class="ship-it-announcement sr-only" role="status">{{ announcement }}</p>
    <p v-if="part === 'payoff'" class="ship-it-recall text-sm font-semibold uppercase tracking-wide">Back to the question from the start</p>
    <p class="ship-it-scenario mb-4">{{ shipIt.scenario }}</p>
    <p v-if="part === 'scenario'" class="ship-it-hold">Hold your answer. The lesson comes back to this question at the end.</p>

    <ul v-else ref="list" class="space-y-2">
      <li v-for="option in options" :key="option.text">
        <button
          type="button"
          class="ship-it-option press-feedback block w-full text-left px-3 py-2 rounded-(--corner-md) border-l-4"
          :class="{
            'border-incorrect text-incorrect line-through': ruledOut.includes(option.text),
            'border-correct text-correct font-semibold': shipped && isAnswer(option),
            'border-border-control hover:bg-bg': !ruledOut.includes(option.text) && !(shipped && isAnswer(option)),
          }"
          :disabled="shipped || ruledOut.includes(option.text)"
          @click="pick(option)"
        >
          {{ option.text }}
        </button>
        <p v-if="showsFeedback(option)" class="ship-it-feedback text-sm mt-1 pl-4" tabindex="-1">{{ option.feedback }}</p>
      </li>
    </ul>

    <div v-if="shipped && part !== 'scenario'" class="ship-it-result mt-4">
      <p class="font-semibold">{{ resultText }}</p>
      <p class="text-sm italic">Our conclusion from the findings above. No study tested it directly.</p>
    </div>
  </section>
</template>
