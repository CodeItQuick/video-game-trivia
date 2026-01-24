﻿<script setup lang="ts">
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
    <h1>{{ gameInstance ? '1: Game Lobby' : 'Dota 2 IQ Test' }}</h1>
    <p v-if="!gameInstance" class="lobby-description">Test your Dota 2 knowledge! Answer 10 questions correctly to complete the test and earn MMR.</p>
    <button
      type="button"
      v-if="!gameInstance"
      @click="requestNewInstance"
    >
      1: Start IQ Test
    </button>
  </div>
</template>

<style scoped>
.game-lobby {
  padding: 1rem;
}

.lobby-description {
  margin: 1rem 0;
  font-size: 1.1rem;
  line-height: 1.5;
}
</style>
