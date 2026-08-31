<script setup lang="ts">
import SimpleForm from '../../components/SimpleForm.vue';
import { quizRegistry } from '../../quiz-registry/quiz-registry';
import { playerName, rememberPlayerName } from '../../player-identity';
import { onMounted, ref } from 'vue';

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

// QUIZ-131. A name that is already known does not get asked for again, so the
// stored name is what this screen renders for: nothing.
const knownName = ref<string | null>(playerName());

const startWith = async (name: string) => {
  error.value = null;
  try {
    const response = await fetch(`${props.hostAddress}/api/create-new-game?playerOne=${name}&session_id=${props.sessionId}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    const playersAddedResponse = await response.json();

    if (playersAddedResponse?.newGameCreated) {
      rememberPlayerName(name);
      emit('playersAdded', name);
    }
  } catch (e) {
    error.value = 'Failed to start game. Please try again.';
  }
};

const handleSubmit = (formData: Record<string, string | number>) =>
  startWith(formData.playerName as string);

/**
 * A returning player never sees this screen. The sitting starts on their stored
 * name instead, and a failure here falls back to the form: the name is not the
 * reason the request failed, so asking for it again would be a lie.
 */
onMounted(async () => {
  if (!props.gameInstance || !knownName.value) return;

  await startWith(knownName.value);
  if (error.value) knownName.value = null;
});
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
      v-if="gameInstance && !knownName"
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
