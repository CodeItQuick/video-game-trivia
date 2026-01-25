<template>
  <div class="game-lobby flex flex-col">
    <div class="flex m-4 justify-end mx-auto">
      <SimpleCard
        :title="gameInstance ? 'Game Lobby' : 'Dota 2 IQ Test'"
        :description="!gameInstance ? 'Test your Dota 2 knowledge! Answer 10 questions correctly to complete the test and earn MMR.' : ''"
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
        class="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
      >
        Start IQ Test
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
  gameCreated: [];
}>();

const hostAddress = true ? 'http://localhost:3000': '';

const requestNewInstance = async () => {
  const gameInstanceResponse = await fetch(`${hostAddress}/api/`).then(x => x.json());
  console.log(gameInstanceResponse);

  if (gameInstanceResponse?.gameInstanceMade) {
    emit('gameCreated');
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
