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
    <h1>4: Game is over! {{ currentPlayer }} got 10 questions correct!</h1>

    <button
      type="button"
      @click="requestNewInstance"
      class="new-game-button"
    >
      4: Create New Game
    </button>
  </div>
</template>

<style scoped>
.game-over {
  padding: 1rem;
  text-align: center;
}

.new-game-button {
  margin-top: 1rem;
  padding: 1rem 2rem;
  font-size: 1.1rem;
}
</style>

