<script setup lang="ts">
defineProps<{
  currentPlayer: string;
}>();

const emit = defineEmits<{
  createNewGame: [];
}>();
</script>

<template>
  <div class="game-over">
    <h1>4: Game is over! {{ currentPlayer }} has 3 coins!</h1>

    <button
      type="button"
      @click="emit('createNewGame')"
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

