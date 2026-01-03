<script setup lang="ts">

import {ref} from "vue";

defineProps<{ msg: string }>()

const gameInstance = ref(false);
const playersAdded = ref(false);
const gameOver = ref(false);
const currentCategory = ref('Default Category');
const currentQuestion = ref('Default Question');
const currentPlayer = ref('Jeff');

const hostAddress = true ? 'http://localhost:3000': '';

const requestNewInstance = async () => {
  const gameInstanceResponse = await fetch(`${hostAddress}/api/`).then(x => x.json())
  playersAdded.value = false;
  gameOver.value = false;
  console.log(gameInstanceResponse)
  gameInstance.value =  gameInstanceResponse?.gameInstanceMade || false;
}

const addPlayers = async () => {
  const playersAddedResponse = await fetch(`${hostAddress}/api/create-new-game`).then(x => x.json())
  console.log(playersAddedResponse)
  playersAdded.value =  playersAddedResponse?.newGameCreated || false;
}
const askQuestion = async () => {
  const askQuestionResponse = await fetch(`${hostAddress}/api/ask-question`).then(x => x.json())
  console.log(askQuestionResponse)
  currentCategory.value =  askQuestionResponse?.category || '';
  currentQuestion.value =  askQuestionResponse?.question || '';
}
const answerQuestion = async () => {
  const answerQuestionResponse = await fetch(`${hostAddress}/api/answer-question`).then(x => x.json())
  console.log(answerQuestionResponse)
  gameOver.value =  answerQuestionResponse?.gameOver || false;
  currentPlayer.value =  answerQuestionResponse?.currentPlayer || false;
}
console.log(gameInstance)
console.log(playersAdded)
console.log(gameOver)
console.log(currentCategory)
</script>

<template>
  <h1>{{ msg }}</h1>

  <div class="card">
    <h1 v-if="!gameInstance && !playersAdded && !gameOver">{{ gameInstance ? '1: Games Lobby': '' }}</h1>
    <button type="button" v-if="!gameInstance && !playersAdded" @click="requestNewInstance">1: Create New Game</button>
    <h1 v-if="gameInstance && !playersAdded && !gameOver">{{ gameInstance ? '2: Game Lobby': '' }}</h1>
    <button type="button" v-if="gameInstance && !playersAdded" @click="addPlayers">2: Add Players</button>
    <h1 v-if="gameInstance && playersAdded && !gameOver">{{
        gameInstance ? `3: Current Game - Player ${currentPlayer}` : ''
      }}</h1>
    <button type="button" v-if="gameInstance && playersAdded && !gameOver" @click="askQuestion">Get Current Question</button>
    <div v-if="gameInstance && playersAdded && !gameOver && currentCategory !== 'Default Category'">3:
      {{ currentCategory }}</div>
    <div v-if="gameInstance && playersAdded && !gameOver && currentQuestion !== 'Default Question'">3:
      <h1>{{ currentQuestion[0] }}</h1>
      <div>{{ currentQuestion[1] }}</div>
      <div>{{ currentQuestion[2] }}</div>
      <div>{{ currentQuestion[3] }}</div>
      <div>{{ currentQuestion[4] }}</div>
    </div>
    <button type="button" v-if="gameInstance && playersAdded && !gameOver" @click="answerQuestion">3: Answer Correct</button>
    <div v-if="gameInstance && playersAdded && gameOver">4: Game is over!</div>
    <button type="button" v-if="gameInstance && playersAdded && gameOver" @click="requestNewInstance">4: Create New Game</button>
  </div>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
