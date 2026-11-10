<script setup lang="ts">
import { ref } from 'vue';
import type { ApplyCard } from './lesson-types';

const props = defineProps<{ card: ApplyCard; text: string }>();
const emit = defineEmits<{ pick: [correct: boolean] }>();

const picked = ref<number | null>(null);

const pick = (choice: number) => {
  if (picked.value !== null) return;
  picked.value = choice;
  emit('pick', choice === props.card.answer);
};
</script>

<template>
  <div class="apply-card rounded border border-border-control p-4">
    <p class="card-scenario mb-3">{{ card.scenario }}</p>
    <div class="flex flex-wrap gap-2 mb-3">
      <button
        v-for="(choice, index) in card.choices"
        :key="choice"
        type="button"
        class="card-choice px-3 py-1 rounded border"
        :class="{
          'border-sage text-sage font-semibold': picked !== null && index === card.answer,
          'border-rose text-rose': picked === index && index !== card.answer,
          'border-border-control': picked === null || (index !== card.answer && index !== picked),
        }"
        :aria-pressed="picked === index"
        @click="pick(index)"
      >
        {{ choice }}
      </button>
    </div>
    <template v-if="picked !== null">
      <p class="card-headline font-semibold" role="status">
        {{ picked === card.answer ? 'Correct.' : 'Not quite.' }} {{ card.headline }}
      </p>
      <details class="mt-2">
        <summary class="text-sage underline cursor-pointer">Why</summary>
        <p class="card-text mt-2 text-sm">{{ text }}</p>
      </details>
    </template>
  </div>
</template>
