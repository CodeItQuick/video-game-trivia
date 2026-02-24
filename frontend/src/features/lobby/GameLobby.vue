<template>
  <div class="game-lobby flex flex-col">
    <div class="flex m-4 justify-end mx-auto">
      <SimpleCard
        :title="gameInstance ? 'Game Lobby' : 'Choose Your Quiz'"
        :description="!gameInstance ? 'Select which quiz you would like to take and test your knowledge!' : ''"
        :show-read-more="false"
        :show-header="true"
      >
      </SimpleCard>
    </div>

    <!-- Quiz Type Selection -->
    <div v-if="!gameInstance" class="flex flex-col gap-4 m-4 mx-auto max-w-md">
      <div v-if="error" class="flex items-center justify-between p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded text-red-300">
        <span>{{ error }}</span>
        <button
          type="button"
          class="ml-4 px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded transition-colors text-sm"
          @click="error = null"
        >
          Dismiss
        </button>
      </div>
      <button
        v-for="quiz in quizRegistry"
        :key="quiz.id"
        type="button"
        @click="requestNewInstance(quiz.questionerType)"
        :class="`px-8 py-4 text-lg leading-5 text-white transition-colors duration-300 transform ${quiz.buttonColor} rounded-md focus:outline-none`"
      >
        {{ quiz.emoji }} {{ quiz.label }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import SimpleCard from '../../components/SimpleCard.vue';
import { quizRegistry } from '../../quiz-registry/quiz-registry';
import { ref } from 'vue';

const props = defineProps<{
  gameInstance: boolean;
  hostAddress: string;
}>();

const emit = defineEmits<{
  gameCreated: [sessionId: string, questionerType: string];
}>();

const error = ref<string | null>(null);

const requestNewInstance = async (questionerType: string) => {
  try {
    const response = await fetch(`${props.hostAddress}/api/?questioner_type=${questionerType}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    const gameInstanceResponse = await response.json();
    console.log(gameInstanceResponse);

    if (gameInstanceResponse?.gameInstanceMade && gameInstanceResponse?.sessionId) {
      emit('gameCreated', gameInstanceResponse.sessionId, questionerType);
    }
  } catch (e) {
    error.value = 'Failed to start game. Please try again.';
  }
};
</script>

<style scoped>
.game-lobby {
  padding: 1rem;
  display: flex;
  justify-content: center;
}
</style>
