<script setup lang="ts">

import {ref} from "vue";
import GameLobby from './GameLobby.vue';
import PlayerSetup from './PlayerSetup.vue';
import GamePlay from './GamePlay.vue';
import GameOver from './GameOver.vue';

defineProps<{ msg: string }>()

const gameInstance = ref(false);
const playersAdded = ref(false);
const gameOver = ref(false);
const currentPlayer = ref('Jeff');
const winner = ref('');
const finalMMR = ref(0);

const onGameCreated = () => {
  gameInstance.value = true;
};

const onPlayersAdded = (playerName: string) => {
  playersAdded.value = true;
  currentPlayer.value = playerName;
};

const onGameOver = (winnerName: string, mmr: number) => {
  gameOver.value = true;
  winner.value = winnerName;
  finalMMR.value = mmr;
};

const onRestart = () => {
  gameInstance.value = true;
  playersAdded.value = false;
  gameOver.value = false;
  winner.value = '';
  finalMMR.value = 0;
};
</script>

<template>
  <h1>{{ msg }}</h1>

  <div class="card">
    <!-- Game Lobby Screen -->
    <GameLobby
      v-if="!gameInstance && !playersAdded && !gameOver"
      :game-instance="gameInstance"
      @game-created="onGameCreated"
    />

    <!-- Player Setup Screen -->
    <PlayerSetup
      v-if="gameInstance && !playersAdded && !gameOver"
      :game-instance="gameInstance"
      @players-added="onPlayersAdded"
    />

    <!-- Game Play Screen -->
    <GamePlay
      v-if="gameInstance && playersAdded && !gameOver"
      :initial-player="currentPlayer"
      @game-over="onGameOver"
    />

    <!-- Game Over Screen -->
    <GameOver
      v-if="gameInstance && playersAdded && gameOver"
      :current-player="winner"
      :final-mmr="finalMMR"
      @restart="onRestart"
    />
  </div>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
