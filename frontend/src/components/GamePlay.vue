<script setup lang="ts">
defineProps<{
  currentPlayer: string;
  currentCategory: string;
  currentQuestion: string | (string | undefined)[];
  isInPenaltyBox: boolean;
  turn: string;
  correctAnswer: boolean | undefined;
  currentPlayerCoins: number;
}>();

const emit = defineEmits<{
  answerQuestion: [answerIdx: number];
  answerComputer: [];
  attemptEscape: [];
  endTurn: [];
}>();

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
      @click="emit('attemptEscape')"
      class="escape-button"
    >
      Attempt Escape!
    </button>

    <!-- Answer Buttons for Human Player -->
    <div v-if="!isInPenaltyBox && turn === 'start' && currentPlayer !== 'computer'" class="answer-buttons">
      <button type="button" @click="() => emit('answerQuestion', 1)">3: Answer a</button>
      <button type="button" @click="() => emit('answerQuestion', 2)">3: Answer b</button>
      <button type="button" @click="() => emit('answerQuestion', 3)">3: Answer c</button>
      <button type="button" @click="() => emit('answerQuestion', 4)">3: Answer d</button>
    </div>

    <!-- Computer Answer Button -->
    <button
      type="button"
      v-if="!isInPenaltyBox && turn === 'start' && currentPlayer === 'computer'"
      @click="emit('answerComputer')"
      class="computer-answer-button"
    >
      3: Generate Computer Answer
    </button>

    <!-- End Turn Button and Result -->
    <div v-if="turn === 'answered'" class="turn-result">
      <div class="result-message">
        {{ correctAnswer
          ? `You got the question right and have ${currentPlayerCoins} coins!`
          : 'You got the question wrong!'
        }}
      </div>
      <button type="button" @click="emit('endTurn')">3: End Turn</button>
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
  background-color: rgba(0, 255, 0, 0.1);
  border-radius: 4px;
  margin-bottom: 1rem;
}

.turn-result button {
  padding: 0.75rem 1.5rem;
}
</style>

