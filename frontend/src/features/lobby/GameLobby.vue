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
      <button
        type="button"
        @click="requestNewInstance('developer')"
        class="px-8 py-4 text-lg leading-5 text-white transition-colors duration-300 transform bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:bg-blue-700"
      >
        📊 Senior Developer Quiz
      </button>
      <button
        type="button"
        @click="requestNewInstance('mbti')"
        class="px-8 py-4 text-lg leading-5 text-white transition-colors duration-300 transform bg-purple-600 rounded-md hover:bg-purple-700 focus:outline-none focus:bg-purple-700"
      >
        🧠 MBTI Personality Quiz
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import SimpleCard from '../../components/SimpleCard.vue';

const props = defineProps<{
  gameInstance: boolean;
  hostAddress: string;
}>();

const emit = defineEmits<{
  gameCreated: [sessionId: string, questionerType: string];
}>();

const requestNewInstance = async (questionerType: 'developer' | 'mbti') => {
  const gameInstanceResponse = await fetch(`${props.hostAddress}/api/?questioner_type=${questionerType}`).then(x => x.json());
  console.log(gameInstanceResponse);

  if (gameInstanceResponse?.gameInstanceMade && gameInstanceResponse?.sessionId) {
    emit('gameCreated', gameInstanceResponse.sessionId, questionerType);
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
