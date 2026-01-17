<script setup lang="ts">

import {ref, watch} from "vue";

defineProps<{ msg: string }>()

const gameInstance = ref(false);
const playersAdded = ref(false);
const gameOver = ref(false);
const currentCategory = ref('Default Category');
const currentQuestion = ref('Default Question');
const currentPlayer = ref('Jeff');
const isInPenaltyBox = ref(undefined);
const correctAnswer = ref(undefined);
const currentPlayerCoins = ref(0);
const turn = ref('start');
const playerOne = ref('Enter Player One');
// const playerTwo = ref('Enter Player Two');

const hostAddress = false ? 'http://localhost:3000': '';

const requestNewInstance = async () => {
  const gameInstanceResponse = await fetch(`${hostAddress}/api/`).then(x => x.json())
  playersAdded.value = false;
  gameOver.value = false;
  console.log(gameInstanceResponse)
  gameInstance.value =  gameInstanceResponse?.gameInstanceMade || false;
}

const addPlayers = async (difficulty: string) => {
  const playersAddedResponse = await fetch(`${hostAddress}/api/create-new-game?playerOne=${playerOne.value}&difficulty=${difficulty}`).then(x => x.json())

  playersAdded.value =  playersAddedResponse?.newGameCreated || false;
  currentPlayer.value = playerOne.value;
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
    <h1 v-if="!gameInstance && !playersAdded && !gameOver">{{ gameInstance ? '1: Games Lobby': '' }}</h1>
    <button type="button" v-if="!gameInstance && !playersAdded" @click="requestNewInstance">1: Create New Game</button>
    <h1 v-if="gameInstance && !playersAdded && !gameOver">{{ gameInstance ? '2: Game Lobby': '' }}</h1>
    <div>
      <label for="playerOne" v-if="gameInstance && !playersAdded" >Player One</label>
      <input name="playerOne" v-model="playerOne" type="text" v-if="gameInstance && !playersAdded" />
    </div>
    <div>
      <button type="button" v-if="gameInstance && !playersAdded" @click="() => addPlayers('easy')">Player vs Easy Computer</button>
    </div>
    <div>
      <button type="button" v-if="gameInstance && !playersAdded" @click="() => addPlayers('medium')">Player vs Medium Computer</button>
    </div>
    <div>
      <button type="button" v-if="gameInstance && !playersAdded" @click="() => addPlayers('hard')">Player vs Hard Computer</button>
    </div>
    <h1 v-if="gameInstance && playersAdded && !gameOver">{{
        gameInstance ? `3: Current Game - ${currentPlayer !== 'easy' && currentPlayer !== 'medium' && currentPlayer !== 'hard' ? 'Player ' + currentPlayer: currentPlayer + ' difficulty computer'}` : ''
      }}</h1>
    <div v-if="gameInstance && playersAdded && !gameOver && currentCategory !== 'Default Category' && !isInPenaltyBox && turn ==='start'">3:
      {{ currentCategory }}</div>
    <div v-if="gameInstance && playersAdded && !gameOver && currentQuestion !== 'Default Question' && !isInPenaltyBox && turn ==='start'">
      <h3>{{ currentQuestion[0] }}</h3>
      <div>{{ currentQuestion[1] }}</div>
      <div>{{ currentQuestion[2] }}</div>
      <div>{{ currentQuestion[3] }}</div>
      <div>{{ currentQuestion[4] }}</div>
    </div>
    <div v-if="gameInstance && playersAdded && !gameOver && isInPenaltyBox && turn === 'start'">You are in the penalty box!</div>
    <button type="button" v-if="gameInstance && playersAdded && !gameOver && isInPenaltyBox && turn === 'start'" @click="() => attemptEscape()">Attempt Escape!</button>
    <button type="button" v-if="gameInstance && playersAdded && !gameOver && !isInPenaltyBox && turn === 'start' && currentPlayer !== 'computer'" @click="() => answerQuestion(1)">3: Answer a</button>
    <button type="button" v-if="gameInstance && playersAdded && !gameOver && !isInPenaltyBox && turn === 'start' && currentPlayer !== 'computer'" @click="() => answerQuestion(2)">3: Answer b</button>
    <button type="button" v-if="gameInstance && playersAdded && !gameOver && !isInPenaltyBox && turn === 'start' && currentPlayer !== 'computer'" @click="() => answerQuestion(3)">3: Answer c</button>
    <button type="button" v-if="gameInstance && playersAdded && !gameOver && !isInPenaltyBox && turn === 'start' && currentPlayer !== 'computer'" @click="() => answerQuestion(4)">3: Answer d</button>
    <button type="button" v-if="gameInstance && playersAdded && !gameOver && !isInPenaltyBox && turn === 'start' && currentPlayer==='computer'" @click="() => answerComputer()">3: Generate Computer Answer</button>
    <button type="button" v-if="gameInstance && playersAdded && !gameOver && turn === 'answered'" @click="endTurn">3: End Turn</button>
    <div v-if="gameInstance && playersAdded && !gameOver && turn === 'answered'" >{{
        correctAnswer ? `You got the question right and have ${currentPlayerCoins} coins!` : 'You got the question wrong and are in the penalty box!'
      }}</div>
    <div v-if="gameInstance && playersAdded && gameOver">4: Game is over! {{ currentPlayer }} has 3 coins!</div>
    <button type="button" v-if="gameInstance && playersAdded && gameOver" @click="requestNewInstance">4: Create New Game</button>
  </div>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
