<script setup lang="ts">
import { computed, ref } from 'vue';
import ApplyCardView from './ApplyCardView.vue';
import LessonTakeaway from './LessonTakeaway.vue';
import type { ApplyCard, ApplyStep } from './lesson-types';

// The cards one at a time, as the QUIZ-595 game shows its rounds, then the takeaway. QUIZ-598.
const props = defineProps<{ steps: (ApplyStep & { card: ApplyCard })[]; takeaways: ApplyStep[] }>();

const index = ref(0);
const answered = ref(false);
const score = ref(0);
const finished = ref(false);

const step = computed(() => props.steps[index.value]!);
const lastCard = computed(() => index.value === props.steps.length - 1);

const onPick = (correct: boolean) => {
  answered.value = true;
  if (correct) score.value++;
};

const next = () => {
  if (lastCard.value) {
    finished.value = true;
    return;
  }
  index.value++;
  answered.value = false;
};
</script>

<template>
  <div class="apply-deck">
    <div class="flex justify-between text-sm mb-3">
      <span v-if="!finished" class="deck-progress">Card {{ index + 1 }} of {{ steps.length }}</span>
      <span v-else>Done</span>
      <span class="deck-score">Score: {{ score }}</span>
    </div>

    <template v-if="!finished">
      <ApplyCardView :key="step.text" :card="step.card" :text="step.text" @pick="onPick" />
      <button v-if="answered" type="button" class="deck-next text-sage underline mt-3" @click="next">
        {{ lastCard ? 'See the takeaway' : 'Next card' }}
      </button>
    </template>

    <div v-else class="lesson-takeaway rounded border-2 border-sage p-4">
      <p class="deck-final font-semibold mb-2">You scored {{ score }} of {{ steps.length }}.</p>
      <LessonTakeaway v-if="takeaways.length" :steps="takeaways" />
    </div>
  </div>
</template>
