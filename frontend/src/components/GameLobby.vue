<script setup lang="ts">
defineProps<{
  gameInstance: boolean;
}>();

const emit = defineEmits<{
  createGame: [];
}>();
</script>

<template>
  <div class="game-lobby">
    <h1>{{ gameInstance ? '1: Games Lobby' : '' }}</h1>
    <button
      type="button"
      v-if="!gameInstance"
      @click="emit('createGame')"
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
