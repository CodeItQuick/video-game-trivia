<script setup lang="ts">
import { ref } from 'vue';

defineProps<{
  gameInstance: boolean;
}>();

const emit = defineEmits<{
  playersAdded: [playerName: string];
}>();

const playerOne = ref('');
const hostAddress = true ? 'http://localhost:3000': '';

const addPlayers = async (playerName: string) => {
  const playersAddedResponse = await fetch(`${hostAddress}/api/create-new-game?playerOne=${playerName}`).then(x => x.json());

  if (playersAddedResponse?.newGameCreated) {
    emit('playersAdded', playerName);
  }
};
</script>

<template>
  <div class="player-setup">
    <h1 v-if="gameInstance">2: Enter Your Name</h1>

    <div class="player-input">
      <label for="playerOne">Your Name</label>
      <input
        name="playerOne"
        v-model="playerOne"
        type="text"
        placeholder="Enter your name"
      />
    </div>

    <div class="difficulty-buttons">
      <button
        type="button"
        @click="() => addPlayers(playerOne)"
      >
        Begin Dota 2 IQ Test
      </button>
    </div>
  </div>
</template>

<style scoped>
.player-setup {
  padding: 1rem;
}

.player-input {
  margin: 1rem 0;
}

.player-input label {
  display: block;
  margin-bottom: 0.5rem;
}

.player-input input {
  padding: 0.5rem;
  width: 200px;
}

.difficulty-buttons {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.difficulty-buttons button {
  padding: 0.5rem 1rem;
}
</style>

