<script setup lang="ts">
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

<template>
  <div class="game-lobby">
    <h1>{{ gameInstance ? '1: Games Lobby' : '' }}</h1>
    <button
      type="button"
      v-if="!gameInstance"
      @click="requestNewInstance"
    >
      1: Create New Game
    </button>
  </div>
</template>

<style scoped>
.game-lobby {
  padding: 1rem;
}
</style>
