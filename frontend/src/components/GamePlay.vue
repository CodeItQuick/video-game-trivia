<script setup lang="ts">
import { ref, watch } from 'vue';
import ButtonGroup from './components/buttonGroup.vue';

const props = defineProps<{
  initialPlayer: string;
  sessionId: string;
}>();

const emit = defineEmits<{
  gameOver: [winner: string, finalMMR: number];
}>();

const hostAddress = false ? 'http://localhost:3000': '';

const currentPlayer = ref(props.initialPlayer);
const currentCategory = ref('Default Category');
const currentQuestion = ref<string | (string | undefined)[]>('Default Question');
const correctAnswer = ref<boolean | undefined>(undefined);
const currentPlayerCoins = ref(0);
const totalQuestionsAnswered = ref(0);
const currentPlayerMMR = ref(2000);
const turn = ref('start');

const askQuestion = async () => {
  const askQuestionResponse = await fetch(`${hostAddress}/api/ask-question?session_id=${props.sessionId}`).then(x => x.json());
  console.log(askQuestionResponse);
  currentCategory.value = askQuestionResponse?.category || '';
  currentQuestion.value = askQuestionResponse?.question || '';
  totalQuestionsAnswered.value = askQuestionResponse?.totalQuestionsAnswered || 0;
  currentPlayerCoins.value = askQuestionResponse?.currentPlayerCoins || 0;
  currentPlayerMMR.value = askQuestionResponse?.currentPlayerMMR || 2000;
};

const answerQuestion = async (answerIdx: number) => {
  const answerQuestionResponse = await fetch(`${hostAddress}/api/answer-question?answer_idx=${answerIdx}&session_id=${props.sessionId}`).then(x => x.json());
  console.log(answerQuestionResponse);

  if (answerQuestionResponse?.gameOver) {
    emit('gameOver', answerQuestionResponse?.currentPlayer, answerQuestionResponse?.currentPlayerMMR || 0);
    return;
  }

  currentPlayer.value = answerQuestionResponse?.currentPlayer;
  turn.value = 'answered';
  correctAnswer.value = answerQuestionResponse?.correctAnswer || false;
  currentPlayerCoins.value = answerQuestionResponse?.currentPlayerCoins || 0;
  totalQuestionsAnswered.value = answerQuestionResponse?.totalQuestionsAnswered || 0;
  currentPlayerMMR.value = answerQuestionResponse?.currentPlayerMMR || 0;
};


const endTurn = async () => {
  const rotatedPlayer = await fetch(`${hostAddress}/api/end-turn?session_id=${props.sessionId}`).then(x => x.json());

  currentPlayer.value = rotatedPlayer?.currentPlayer;
  correctAnswer.value = rotatedPlayer.correctAnswer;
  totalQuestionsAnswered.value = rotatedPlayer?.totalQuestionsAnswered || 0;
  currentPlayerCoins.value = rotatedPlayer?.currentPlayerCoins || 0;
  currentPlayerMMR.value = rotatedPlayer?.currentPlayerMMR || 2000;
  turn.value = 'start';
};

// Initialize question when component mounts
askQuestion();

// Ask new question when player changes
watch(turn, async () => {
  if (turn.value === 'start') {
    await askQuestion();
  }
});

</script>

<template>
  <div class="game-play">
    <h1>Developer Quiz - {{ currentPlayer }}</h1>
    <div class="score-display">
      <span>Questions: {{ totalQuestionsAnswered }}/10</span>
      <span>Correct: {{ currentPlayerCoins }}/{{ totalQuestionsAnswered }}</span>
      <span class="mmr">MMR: {{ currentPlayerMMR }}</span>
    </div>

    <!-- Question Display -->
    <div
      v-if="currentCategory !== 'Default Category' && turn === 'start'"
      class="question-section"
    >
      <div class="category">{{ currentCategory }}</div>

      <div v-if="Array.isArray(currentQuestion) && currentQuestion[0] !== 'Default Question'" class="question-content">
        <h3>{{ currentQuestion[0] }}</h3>
        <ButtonGroup
            :buttons="[
              { id: '1', label: `(a) ${currentQuestion[1]}`, variant: 'primary' },
              { id: '2', label: `(b) ${currentQuestion[2]}`, variant: 'primary' },
              { id: '3', label: `(c) ${currentQuestion[3]}`, variant: 'primary' },
              { id: '4', label: `(d) ${currentQuestion[4]}`, variant: 'primary' }
            ]"
            direction="vertical"
            max-width="max-w-2xl"
            gap="gap-y-3"
            @button-click="(id: string) => answerQuestion(Number(id))"
        />
      </div>
    </div>

    <!-- End Turn Button and Result -->
    <div v-if="turn === 'answered'" class="turn-result">
      <div class="result-message" :class="{ 'correct-answer': correctAnswer, 'wrong-answer': !correctAnswer }">
        {{ correctAnswer
          ? `Correct! ${totalQuestionsAnswered}/10 questions answered (${currentPlayerCoins} correct) - MMR: ${currentPlayerMMR}`
          : `Wrong! ${totalQuestionsAnswered}/10 questions answered (${currentPlayerCoins} correct) - MMR: ${currentPlayerMMR}`
        }}
      </div>
      <button class="bg-gray-600 text-white hover:bg-gray-700 border-gray-600" type="button" @click="endTurn">Next Question</button>
    </div>
  </div>
</template>

<style scoped>
.game-play {
  padding: 1rem;
}

.score-display {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.score-display .mmr {
  color: #61dafb;
  font-weight: bold;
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

.answer-buttons {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  margin: 1rem 0;
}

.answer-buttons button {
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

