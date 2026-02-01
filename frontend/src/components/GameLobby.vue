<template>
  <div class="game-lobby flex flex-col">
    <div class="flex m-4 justify-end mx-auto">
      <SimpleCard
        :title="gameInstance ? 'Game Lobby' : 'Are You a Senior Developer?'"
        :description="!gameInstance ? 'Test your developer knowledge! Answer 10 questions to complete the quiz and earn your MMR ranking.' : ''"
        :show-read-more="false"
        :show-header="true"
      >
      </SimpleCard>
    </div>
    <div class="flex m-4 justify-end mx-auto">
      <button
        v-if="!gameInstance"
        type="button"
        @click="requestNewInstance"
        class="px-8 py-2.5 leading-5 text-white transition-colors duration-300 transform bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600"
      >
        Start Developer Quiz
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import SimpleCard from './components/simpleCard.vue';

defineProps<{
  gameInstance: boolean;
}>();

const emit = defineEmits<{
  gameCreated: [sessionId: string];
}>();

const hostAddress = false ? 'http://localhost:3000': '';

const requestNewInstance = async () => {
  const gameInstanceResponse = await fetch(`${hostAddress}/api/`).then(x => x.json());
  console.log(gameInstanceResponse);

  if (gameInstanceResponse?.gameInstanceMade && gameInstanceResponse?.sessionId) {
    emit('gameCreated', gameInstanceResponse.sessionId);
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
