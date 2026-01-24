<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{
  initialPlayer: string;
}>();

const emit = defineEmits<{
  gameOver: [winner: string];
}>();

const hostAddress = true ? 'http://localhost:3000': '';

const currentPlayer = ref(props.initialPlayer);
const currentCategory = ref('Default Category');
const currentQuestion = ref<string | (string | undefined)[]>('Default Question');
const isInPenaltyBox = ref(false);
const correctAnswer = ref<boolean | undefined>(undefined);
const currentPlayerCoins = ref(0);
const turn = ref('start');

const askQuestion = async () => {
  const askQuestionResponse = await fetch(`${hostAddress}/api/ask-question`).then(x => x.json());
  console.log(askQuestionResponse);
  currentCategory.value = askQuestionResponse?.category || '';
  currentQuestion.value = askQuestionResponse?.question || '';
  isInPenaltyBox.value = askQuestionResponse?.inPenaltyBox || false;
};

const answerQuestion = async (answerIdx: number) => {
  const answerQuestionResponse = await fetch(`${hostAddress}/api/answer-question?answer_idx=${answerIdx}`).then(x => x.json());
  console.log(answerQuestionResponse);

  if (answerQuestionResponse?.gameOver) {
    emit('gameOver', answerQuestionResponse?.currentPlayer);
    return;
  }

  currentPlayer.value = answerQuestionResponse?.currentPlayer;
  isInPenaltyBox.value = answerQuestionResponse?.penaltyBox || false;
  turn.value = 'answered';
  correctAnswer.value = answerQuestionResponse?.correctAnswer || false;
  currentPlayerCoins.value = answerQuestionResponse?.currentPlayerCoins || 0;
};

const answerComputer = async () => {
  const answerComputerResponse = await fetch(`${hostAddress}/api/answer-question?answer_idx=1`).then(x => x.json());

  if (answerComputerResponse?.gameOver) {
    emit('gameOver', answerComputerResponse?.currentPlayer);
    return;
  }

  currentPlayer.value = answerComputerResponse?.currentPlayer;
  isInPenaltyBox.value = answerComputerResponse?.penaltyBox || false;
  turn.value = 'answered';
  correctAnswer.value = answerComputerResponse?.correctAnswer || false;
  currentPlayerCoins.value = answerComputerResponse?.currentPlayerCoins || 0;
};

const attemptEscape = async () => {
  const attemptEscapeResponse = await fetch(`${hostAddress}/api/attempt-escape-penalty-box`).then(x => x.json());

  if (attemptEscapeResponse?.gameOver) {
    emit('gameOver', attemptEscapeResponse?.currentPlayer);
    return;
  }

  currentPlayer.value = attemptEscapeResponse?.currentPlayer;
  isInPenaltyBox.value = attemptEscapeResponse?.penaltyBox || false;
};

const endTurn = async () => {
  const rotatedPlayer = await fetch(`${hostAddress}/api/end-turn`).then(x => x.json());

  currentPlayer.value = rotatedPlayer?.currentPlayer;
  correctAnswer.value = rotatedPlayer.correctAnswer;
  turn.value = 'start';
};

// Initialize question when component mounts
askQuestion();

// Ask new question when player changes
watch(currentPlayer, async () => {
  if (currentPlayer.value) {
    await askQuestion();
  }
});

const getPlayerDisplayName = (player: string) => {
  if (player === 'easy' || player === 'medium' || player === 'hard') {
    return `${player} difficulty computer`;
  }
  return `Player ${player}`;
};
</script>

<template>
  <div class="game-play">
    <h1>3: Current Game - {{ getPlayerDisplayName(currentPlayer) }}</h1>

    <!-- Question Display (not in penalty box, at start of turn) -->
    <div
      v-if="currentCategory !== 'Default Category' && !isInPenaltyBox && turn === 'start'"
      class="question-section"
    >
      <div class="category">3: {{ currentCategory }}</div>

      <div v-if="Array.isArray(currentQuestion) && currentQuestion[0] !== 'Default Question'" class="question-content">
        <h3>{{ currentQuestion[0] }}</h3>
        <div class="answer-option">{{ currentQuestion[1] }}</div>
        <div class="answer-option">{{ currentQuestion[2] }}</div>
        <div class="answer-option">{{ currentQuestion[3] }}</div>
        <div class="answer-option">{{ currentQuestion[4] }}</div>
      </div>
    </div>

    <!-- Penalty Box Status -->
    <div v-if="isInPenaltyBox && turn === 'start'" class="penalty-box-message">
      You are in the penalty box!
    </div>

    <!-- Penalty Box Escape Button -->
    <button
      type="button"
      v-if="isInPenaltyBox && turn === 'start'"
      @click="attemptEscape"
      class="escape-button"
    >
      Attempt Escape!
    </button>

    <!-- Answer Buttons for Human Player -->
    <div v-if="!isInPenaltyBox && turn === 'start' && currentPlayer !== 'computer'" class="answer-buttons">
      <button type="button" @click="() => answerQuestion(1)">3: Answer a</button>
      <button type="button" @click="() => answerQuestion(2)">3: Answer b</button>
      <button type="button" @click="() => answerQuestion(3)">3: Answer c</button>
      <button type="button" @click="() => answerQuestion(4)">3: Answer d</button>
    </div>

    <!-- Computer Answer Button -->
    <button
      type="button"
      v-if="!isInPenaltyBox && turn === 'start' && currentPlayer === 'computer'"
      @click="answerComputer"
      class="computer-answer-button"
    >
      3: Generate Computer Answer
    </button>

    <!-- End Turn Button and Result -->
    <div v-if="turn === 'answered'" class="turn-result">
      <div class="result-message" :class="{ 'correct-answer': correctAnswer, 'wrong-answer': !correctAnswer }">
        {{ correctAnswer
          ? `You got the question right! ${currentPlayerCoins}/10 correct (MMR: ${currentPlayerMMR})`
          : 'You got the question wrong!'
        }}
      </div>
      <button type="button" @click="endTurn">3: End Turn</button>
    </div>
  </div>
</template>

<style scoped>
.game-play {
  padding: 1rem;
}

.question-section {
  margin: 1rem 0;
}

.category {
  font-weight: bold;
  margin-bottom: 1rem;
}

.question-content h3 {
  margin-bottom: 1rem;
}

.answer-option {
  padding: 0.5rem;
  margin: 0.25rem 0;
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
}

.penalty-box-message {
  padding: 1rem;
  background-color: rgba(255, 0, 0, 0.2);
  border-radius: 4px;
  margin: 1rem 0;
}

.escape-button {
  margin: 1rem 0;
}

.answer-buttons {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 1rem 0;
}

.answer-buttons button {
  padding: 0.75rem;
}

.computer-answer-button {
  margin: 1rem 0;
  padding: 0.75rem;
}

.turn-result {
  margin: 1rem 0;
}

.result-message {
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.result-message.correct-answer {
  background-color: rgba(0, 255, 0, 0.3);
}

.result-message.wrong-answer {
  background-color: rgba(255, 0, 0, 0.3);
}

.turn-result button {
  padding: 0.75rem 1.5rem;
}
</style>

