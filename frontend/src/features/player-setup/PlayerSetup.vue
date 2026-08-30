<script setup lang="ts">
import SimpleForm from '../../components/SimpleForm.vue';
import { quizRegistry } from '../../quiz-registry/quiz-registry';
import { ref } from 'vue';

const props = defineProps<{
  gameInstance: boolean;
  sessionId: string;
  hostAddress: string;
  questionerType: string;
}>();

const emit = defineEmits<{
  playersAdded: [playerName: string];
}>();

const quizDefinition = quizRegistry.find(q => q.questionerType === props.questionerType) ?? quizRegistry[0]!;
const quizTitle = quizDefinition.label;
const error = ref<string | null>(null);

const playerFields = [
  {
    id: 'playerName',
    label: 'Your Name',
    type: 'text' as const,
    required: true,
    placeholder: 'Enter your name',
    value: ''
  }
];

const handleSubmit = async (formData: Record<string, string | number>) => {
  error.value = null;
  try {
    const playerName = formData.playerName as string;
    const response = await fetch(`${props.hostAddress}/api/create-new-game?playerOne=${playerName}&session_id=${props.sessionId}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    const playersAddedResponse = await response.json();

    if (playersAddedResponse?.newGameCreated) {
      emit('playersAdded', playerName);
    }
  } catch (e) {
    error.value = 'Failed to start game. Please try again.';
  }
};
</script>

<template>
  <div class="flex flex-col p-1 justify-center items-center">
    <div v-if="error" class="error-banner mb-4 w-full max-w-md">
      <span>{{ error }}</span>
      <button
        type="button"
        class="error-dismiss"
        @click="error = null"
      >
        Dismiss
      </button>
    </div>
    <SimpleForm
      v-if="gameInstance"
      :title="`Enter Your Name - ${quizTitle}`"
      :fields="playerFields"
      :submit-button-text="`Begin ${quizTitle}`"
      :grid-columns="1"
      button-alignment="right"
      @submit="handleSubmit"
    />
  </div>
</template>

<style scoped>
</style>
