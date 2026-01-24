<script setup lang="ts">
defineProps<{
  currentPlayer: string;
}>();

const emit = defineEmits<{
  restart: [];
}>();

const hostAddress = true ? 'http://localhost:3000': '';

const requestNewInstance = async () => {
  const gameInstanceResponse = await fetch(`${hostAddress}/api/`).then(x => x.json());
  console.log(gameInstanceResponse);

  if (gameInstanceResponse?.gameInstanceMade) {
    emit('restart');
  }
};
</script>

<template>
  <div class="game-over">
    <h1>4: Game Over! Congratulations {{ currentPlayer }}!</h1>
    <p class="completion-message">You completed the Dota 2 IQ Test with 10/10 correct answers!</p>
    <p class="mmr-message">Final MMR: 250</p>

    <button
      type="button"
      @click="requestNewInstance"
      class="new-game-button"
    >
      4: Start New Game
    </button>
  </div>
</template>

<style scoped>
.game-over {
  padding: 1rem;
  text-align: center;
}

.completion-message {
  font-size: 1.2rem;
  margin: 1rem 0;
}

.mmr-message {
  font-size: 1.5rem;
  color: #61dafb;
  font-weight: bold;
  margin: 1rem 0;
}

.new-game-button {
  margin-top: 1rem;
  padding: 1rem 2rem;
  font-size: 1.1rem;
}
</style>

