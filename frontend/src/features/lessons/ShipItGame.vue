<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue';
import type { ShipIt, ShipItOption } from './lesson-types';

const props = defineProps<{ shipIt: ShipIt }>();
// QUIZ-672. The page keeps its Next button secondary until the game shows its finding.
const emit = defineEmits<{ finished: [done: boolean] }>();

// Sorted, so the answer does not sit in one fixed place. QUIZ-606.
const options = computed(() => [...props.shipIt.options].sort((a, b) => a.text.localeCompare(b.text)));
const list = useTemplateRef<HTMLElement>('list');
const result = useTemplateRef<HTMLElement>('result');
const ruledOut = ref<string[]>([]);
const shipped = ref(false);
watch(shipped, done => emit('finished', done), { immediate: true });

const isAnswer = (option: ShipItOption) => !option.claimId;

const pick = (option: ShipItOption) => {
  if (shipped.value || ruledOut.value.includes(option.text)) return;
  if (isAnswer(option)) shipped.value = true;
  else ruledOut.value.push(option.text);
  // QUIZ-701. A picked option is disabled and loses the focus, so the focus moves to what the pick revealed.
  const item = options.value.indexOf(option);
  void nextTick(() => (shipped.value ? result.value : list.value?.children[item]?.querySelector<HTMLElement>('.ship-it-feedback'))?.focus());
};

const showsFeedback = (option: ShipItOption) =>
  ruledOut.value.includes(option.text) || (shipped.value && isAnswer(option));
</script>

<template>
  <section class="ship-it mb-6 rounded border border-border-control p-4">
    <h2 class="text-xl font-semibold mb-2">{{ shipIt.heading }}</h2>
    <p class="ship-it-scenario mb-4">{{ shipIt.scenario }}</p>

    <ul ref="list" class="space-y-2">
      <li v-for="option in options" :key="option.text">
        <button
          type="button"
          class="ship-it-option block w-full text-left px-3 py-2 rounded border-l-4"
          :class="{
            'border-rose text-rose line-through': ruledOut.includes(option.text),
            'border-sage text-sage font-semibold': shipped && isAnswer(option),
            'border-border-control hover:bg-gray-50': !ruledOut.includes(option.text) && !(shipped && isAnswer(option)),
          }"
          :disabled="shipped || ruledOut.includes(option.text)"
          @click="pick(option)"
        >
          {{ option.text }}
        </button>
        <p v-if="showsFeedback(option)" class="ship-it-feedback text-sm mt-1 pl-4" tabindex="-1">{{ option.feedback }}</p>
      </li>
    </ul>

    <div v-if="shipped" ref="result" class="ship-it-result mt-4" role="status" tabindex="-1">
      <p class="font-semibold">Shipped, after {{ ruledOut.length }} wrong {{ ruledOut.length === 1 ? 'call' : 'calls' }}.</p>
      <p class="text-sm italic">Our conclusion from the findings above. No study tested it directly.</p>
    </div>
  </section>
</template>
