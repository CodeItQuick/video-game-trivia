<script setup lang="ts">

import {ref, watch} from "vue";
import GameLobby from './GameLobby.vue';
import PlayerSetup from './PlayerSetup.vue';
import GamePlay from './GamePlay.vue';
import GameOver from './GameOver.vue';

defineProps<{ msg: string }>()

const gameInstance = ref(false);
const playersAdded = ref(false);
const gameOver = ref(false);
const currentCategory = ref('Default Category');
const currentQuestion = ref('Default Question');
const currentPlayer = ref('Jeff');
const isInPenaltyBox = ref(false);
const correctAnswer = ref<boolean | undefined>(undefined);
const currentPlayerCoins = ref(0);
const turn = ref('start');

const hostAddress = true ? 'http://localhost:3000': '';

const requestNewInstance = async () => {
  const gameInstanceResponse = await fetch(`${hostAddress}/api/`).then(x => x.json())
  playersAdded.value = false;
  gameOver.value = false;
  console.log(gameInstanceResponse)
  gameInstance.value =  gameInstanceResponse?.gameInstanceMade || false;
}

const addPlayers = async (difficulty: string, playerName: string) => {
  const playersAddedResponse = await fetch(`${hostAddress}/api/create-new-game?playerOne=${playerName}&difficulty=${difficulty}`).then(x => x.json())

  playersAdded.value =  playersAddedResponse?.newGameCreated || false;
  currentPlayer.value = playerName;
}

const askQuestion = async () => {
  const askQuestionResponse = await fetch(`${hostAddress}/api/ask-question`).then(x => x.json())
  console.log(askQuestionResponse)
  currentCategory.value =  askQuestionResponse?.category || '';
  currentQuestion.value =  askQuestionResponse?.question || '';
  isInPenaltyBox.value = askQuestionResponse?.inPenaltyBox || false;
}

const answerQuestion = async (answerIdx: number) => {
  const answerQuestionResponse = await fetch(`${hostAddress}/api/answer-question?answer_idx=${answerIdx}`).then(x => x.json())
  console.log(answerQuestionResponse)
  gameOver.value =  answerQuestionResponse?.gameOver || false;
  currentPlayer.value =  answerQuestionResponse?.currentPlayer;
  isInPenaltyBox.value =  answerQuestionResponse?.penaltyBox || false;
  turn.value = 'answered';
  correctAnswer.value = answerQuestionResponse?.correctAnswer || false;
  currentPlayerCoins.value = answerQuestionResponse?.currentPlayerCoins || 0;
}

const answerComputer = async () => {
  const answerComputer = await fetch(`${hostAddress}/api/answer-question?answer_idx=1`).then(x => x.json())
  gameOver.value =  answerComputer?.gameOver || false;
  currentPlayer.value =  answerComputer?.currentPlayer;
  isInPenaltyBox.value =  answerComputer?.penaltyBox || false;
  turn.value = 'answered';
  correctAnswer.value = answerComputer?.correctAnswer || false;
  currentPlayerCoins.value = answerComputer?.currentPlayerCoins || 0;
}

const attemptEscape = async () => {
  const attemptEscapeResponse = await fetch(`${hostAddress}/api/attempt-escape-penalty-box`).then(x => x.json())
  gameOver.value =  attemptEscapeResponse?.gameOver || false;
  currentPlayer.value =  attemptEscapeResponse?.currentPlayer;
  isInPenaltyBox.value =  attemptEscapeResponse?.penaltyBox || false;
}

const endTurn = async () => {
  const rotatedPlayer = await fetch(`${hostAddress}/api/end-turn`).then(x => x.json())

  currentPlayer.value =  rotatedPlayer?.currentPlayer;
  correctAnswer.value = rotatedPlayer.correctAnswer;
  turn.value = 'start';
}

watch(playersAdded, async () => {
  await askQuestion();
})

watch(currentPlayer, async () => {
  if (currentPlayer.value) {
    await askQuestion();
  }
})
</script>

<template>
  <h1>{{ msg }}</h1>

  <div class="card">
    <!-- Game Lobby Screen -->
    <GameLobby
      v-if="!gameInstance && !playersAdded && !gameOver"
      :game-instance="gameInstance"
      @create-game="requestNewInstance"
    />

    <!-- Player Setup Screen -->
    <PlayerSetup
      v-if="gameInstance && !playersAdded && !gameOver"
      :game-instance="gameInstance"
      @add-players="addPlayers"
    />

    <!-- Game Play Screen -->
    <GamePlay
      v-if="gameInstance && playersAdded && !gameOver"
      :current-player="currentPlayer"
      :current-category="currentCategory"
      :current-question="currentQuestion"
      :is-in-penalty-box="isInPenaltyBox"
      :turn="turn"
      :correct-answer="correctAnswer"
      :current-player-coins="currentPlayerCoins"
      @answer-question="answerQuestion"
      @answer-computer="answerComputer"
      @attempt-escape="attemptEscape"
      @end-turn="endTurn"
    />

    <!-- Game Over Screen -->
    <GameOver
      v-if="gameInstance && playersAdded && gameOver"
      :current-player="currentPlayer"
      @create-new-game="requestNewInstance"
    />
  </div>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
