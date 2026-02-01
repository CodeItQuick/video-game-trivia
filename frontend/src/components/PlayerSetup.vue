<script setup lang="ts">
import SimpleForm from './components/simpleForm.vue';

const props = defineProps<{
  gameInstance: boolean;
  sessionId: string;
}>();

const emit = defineEmits<{
  playersAdded: [playerName: string];
}>();

const hostAddress = false ? 'http://localhost:3000': '';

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
  const playerName = formData.playerName as string;
  const playersAddedResponse = await fetch(`${hostAddress}/api/create-new-game?playerOne=${playerName}&session_id=${props.sessionId}`).then(x => x.json());

  if (playersAddedResponse?.newGameCreated) {
    emit('playersAdded', playerName);
  }
};
</script>

<template>
  <div class="flex p-1 justify-center">
    <SimpleForm
      v-if="gameInstance"
      title="Enter Your Name"
      :fields="playerFields"
      submit-button-text="Begin Developer Quiz"
      :grid-columns="1"
      button-alignment="right"
      @submit="handleSubmit"
    />
  </div>
</template>

<style scoped>
</style>

