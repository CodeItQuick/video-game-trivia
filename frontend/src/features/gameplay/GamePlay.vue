<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import ButtonGroup from '../../components/ButtonGroup.vue';
import { quizRegistry } from '../../quiz-registry/quiz-registry';

const props = defineProps<{
  initialPlayer: string;
  sessionId: string;
  hostAddress: string;
  questionerType: string;
}>();

const emit = defineEmits<{
  gameOver: [winner: string, finalMMR: number];
}>();

const quizDefinition = quizRegistry.find(q => q.questionerType === props.questionerType) ?? quizRegistry[0]!;
const isMultipleChoice = computed(() => quizDefinition.answerStyle === 'multiple-choice');
const quizTitle = quizDefinition.label;

const currentPlayer = ref(props.initialPlayer);
const currentCategory = ref('Default Category');
const currentQuestion = ref<string | (string | undefined)[]>('Default Question');
const currentTags = ref<string[]>([]);
const correctAnswer = ref<boolean | 'partial' | undefined>(undefined);
const currentPlayerCoins = ref(0);
const totalQuestionsAnswered = ref(0);
const totalQuestionsNeeded = ref(quizDefinition.totalQuestions);
const currentPlayerMMR = ref(2000);
const turn = ref('start');
const questionReview = ref<{
  questionText: string;
  answers: string[];
  userAnswerIndex: number;
  correctAnswerIndex: number;
  partialCredit?: number;
  explanation?: string;
} | null>(null);
const isPartialAnswer = computed(() => correctAnswer.value === 'partial');
// A wrong answer always opens the review. A correct one opens it only when the
// question carries an explanation, so banks without any behave as before.
const showQuestionReview = computed(() =>
  isMultipleChoice.value
  && questionReview.value !== null
  && (correctAnswer.value !== true || Boolean(questionReview.value.explanation))
);
const questionError = ref<string | null>(null);
const actionError = ref<string | null>(null);

const askQuestion = async () => {
  questionError.value = null;
  try {
    const response = await fetch(`${props.hostAddress}/api/ask-question?session_id=${props.sessionId}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    const askQuestionResponse = await response.json();
    console.log(askQuestionResponse);
    currentCategory.value = askQuestionResponse?.category || '';
    currentQuestion.value = askQuestionResponse?.question || '';
    currentTags.value = askQuestionResponse?.tags || [];
    totalQuestionsAnswered.value = askQuestionResponse?.totalQuestionsAnswered || 0;
    totalQuestionsNeeded.value = askQuestionResponse?.totalQuestionsNeeded || quizDefinition.totalQuestions;
    currentPlayerCoins.value = askQuestionResponse?.currentPlayerCoins || 0;
    currentPlayerMMR.value = askQuestionResponse?.currentPlayerMMR || 2000;
  } catch (e) {
    questionError.value = 'Failed to load question. Please try again.';
  }
};

const answerQuestion = async (answerIdx: number) => {
  actionError.value = null;
  try {
    const response = await fetch(`${props.hostAddress}/api/answer-question?answer_idx=${answerIdx}&session_id=${props.sessionId}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    const answerQuestionResponse = await response.json();
    console.log(answerQuestionResponse);

    if (answerQuestionResponse?.gameOver) {
      emit('gameOver', answerQuestionResponse?.currentPlayer, answerQuestionResponse?.currentPlayerMMR || 0);
      return;
    }

    currentPlayer.value = answerQuestionResponse?.currentPlayer;
    correctAnswer.value = answerQuestionResponse?.correctAnswer || false;
    questionReview.value = answerQuestionResponse?.questionReview || null;
    currentPlayerCoins.value = answerQuestionResponse?.currentPlayerCoins || 0;
    totalQuestionsAnswered.value = answerQuestionResponse?.totalQuestionsAnswered || 0;
    currentPlayerMMR.value = answerQuestionResponse?.currentPlayerMMR || 0;

    if (quizDefinition.autoAdvance) {
      await endTurn();
      await askQuestion();
    } else {
      turn.value = 'answered';
    }
  } catch (e) {
    actionError.value = 'Failed to submit answer. Please try again.';
  }
};


const endTurn = async () => {
  actionError.value = null;
  try {
    const response = await fetch(`${props.hostAddress}/api/end-turn?session_id=${props.sessionId}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    const rotatedPlayer = await response.json();

    currentPlayer.value = rotatedPlayer?.currentPlayer;
    correctAnswer.value = rotatedPlayer.correctAnswer;
    currentPlayerCoins.value = rotatedPlayer?.currentPlayerCoins || 0;
    currentPlayerMMR.value = rotatedPlayer?.currentPlayerMMR || 2000;
    turn.value = 'start';
  } catch (e) {
    actionError.value = 'Failed to advance turn. Please try again.';
  }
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
  <div class="p-4">
    <h1 class="text-3xl font-bold mb-4">{{ quizTitle }} - {{ currentPlayer }}</h1>

    <!-- Question load error with retry -->
    <div v-if="questionError" class="flex items-center justify-between p-4 mb-4 bg-red-500 bg-opacity-20 border border-red-500 rounded text-red-300">
      <span>{{ questionError }}</span>
      <button
        type="button"
        class="ml-4 px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded transition-colors text-sm"
        @click="askQuestion"
      >
        Retry
      </button>
    </div>

    <!-- Action error (answer / end-turn) -->
    <div v-if="actionError" class="p-4 mb-4 bg-red-500 bg-opacity-20 border border-red-500 rounded text-red-300">
      {{ actionError }}
    </div>

    <!-- Multiple Choice Progress -->
    <div v-if="isMultipleChoice" class="flex justify-between items-center p-4 bg-white bg-opacity-5 rounded mb-4 text-lg">
      <span>Questions: {{ totalQuestionsAnswered }}/{{ totalQuestionsNeeded }}</span>
      <span>Correct: {{ currentPlayerCoins }}/{{ totalQuestionsAnswered }}</span>
      <span class="text-blue-400 font-bold">MMR: {{ currentPlayerMMR }}</span>
    </div>

    <!-- Likert Scale Progress -->
    <div v-if="!isMultipleChoice" class="flex justify-between items-center p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded mb-4 text-lg border border-purple-500/30">
      <span>Progress: {{ totalQuestionsAnswered }}/{{ totalQuestionsNeeded }} questions</span>
      <span class="text-purple-400 font-bold">🧠 Personality Assessment</span>
    </div>

    <!-- Question Display -->
    <div
      v-if="currentCategory !== 'Default Category' && turn === 'start'"
      class="my-4"
    >
      <!-- Display Tags as Badges (only for developer quiz, not MBTI) -->
      <div v-if="currentTags.length > 0 && quizDefinition.showTags" class="flex flex-wrap gap-2 mb-4">
        <span
          v-for="tag in currentTags"
          :key="tag"
          class="px-3 py-1 text-sm font-semibold rounded-full bg-blue-500 bg-opacity-20 text-blue-300 border border-blue-500 border-opacity-40"
        >
          {{ tag }}
        </span>
      </div>

      <div v-if="Array.isArray(currentQuestion) && currentQuestion[0] !== 'Default Question'">
        <h3 class="mb-4 text-xl">{{ currentQuestion[0] }}</h3>
        <div class="flex justify-center">
          <ButtonGroup
              :buttons="Array.from({ length: quizDefinition.answerCount }, (_, i) => ({
                id: String(i + 1),
                label: `(${String.fromCharCode(97 + i)}) ${currentQuestion[i + 1]}`,
                variant: 'primary' as const
              }))"
              direction="vertical"
              max-width="max-w-2xl"
              gap="gap-y-3"
              @button-click="(id: string) => answerQuestion(Number(id))"
          />
        </div>
      </div>
    </div>

    <!-- End Turn Button and Result -->
    <div v-if="turn === 'answered'" class="my-4">
      <!-- Show feedback only for Developer Quiz -->
      <div v-if="isMultipleChoice"
        class="p-4 rounded mb-4"
        :class="{
          'bg-green-500 bg-opacity-30': correctAnswer === true,
          'bg-orange-500 bg-opacity-30': correctAnswer === 'partial',
          'bg-red-500 bg-opacity-30': correctAnswer === false
        }"
      >
        <span v-if="correctAnswer === true">
          Correct! {{ totalQuestionsAnswered }}/{{ totalQuestionsNeeded }} questions answered ({{ currentPlayerCoins }} correct) - MMR: {{ currentPlayerMMR }}
        </span>
        <span v-else-if="correctAnswer === 'partial'">
          Partially Correct (50%)! {{ totalQuestionsAnswered }}/{{ totalQuestionsNeeded }} questions answered ({{ currentPlayerCoins }} correct) - MMR: {{ currentPlayerMMR }}
        </span>
        <span v-else>
          Wrong! {{ totalQuestionsAnswered }}/{{ totalQuestionsNeeded }} questions answered ({{ currentPlayerCoins }} correct) - MMR: {{ currentPlayerMMR }}
        </span>
      </div>

      <!-- Post-answer review: the answer list, plus why, when the question explains itself -->
      <div v-if="showQuestionReview && questionReview" class="mb-4 p-4 bg-white bg-opacity-5 rounded">
        <h3
          class="text-xl font-bold mb-3"
          :class="{
            'text-green-400': correctAnswer === true,
            'text-orange-400': isPartialAnswer,
            'text-red-400': correctAnswer === false
          }"
        >
          Question Review{{ isPartialAnswer ? ' - Partial Credit' : '' }}
        </h3>
        <p class="mb-4 text-lg">{{ questionReview.questionText }}</p>

        <div class="space-y-2">
          <div
            v-for="(answer, index) in questionReview.answers"
            :key="index"
            class="p-3 rounded flex items-start gap-2"
            :class="{
              'bg-green-500 bg-opacity-20 border-2 border-green-500': index === questionReview.correctAnswerIndex,
              'bg-orange-500 bg-opacity-20 border-2 border-orange-500': index === questionReview.userAnswerIndex && index !== questionReview.correctAnswerIndex && isPartialAnswer,
              'bg-red-500 bg-opacity-20 border-2 border-red-500': index === questionReview.userAnswerIndex && index !== questionReview.correctAnswerIndex && !isPartialAnswer,
              'bg-white bg-opacity-5': index !== questionReview.correctAnswerIndex && index !== questionReview.userAnswerIndex
            }"
          >
            <span class="font-semibold">{{ ['(a)', '(b)', '(c)', '(d)', '(e)', '(f)'][index] }}</span>
            <span class="flex-1">{{ answer }}</span>
            <span v-if="index === questionReview.correctAnswerIndex" class="text-green-400 font-bold">
              &#10003; Correct{{ index === questionReview.userAnswerIndex ? ' - Your Answer' : '' }}
            </span>
            <span v-else-if="index === questionReview.userAnswerIndex && isPartialAnswer" class="text-orange-400 font-bold">
              &#8776; Your Answer ({{ Math.round((questionReview.partialCredit ?? 0) * 100) }}%)
            </span>
            <span v-else-if="index === questionReview.userAnswerIndex" class="text-red-400 font-bold">&#10007; Your Answer</span>
          </div>
        </div>

        <div v-if="questionReview.explanation" class="mt-4 pt-4 border-t border-gray-400 border-opacity-40">
          <h4 class="font-bold mb-2">Why</h4>
          <p>{{ questionReview.explanation }}</p>
        </div>
      </div>

      <button
        v-if="!quizDefinition.autoAdvance"
        class="px-6 py-3 bg-gray-600 text-white hover:bg-gray-700 border border-gray-600 rounded transition-colors"
        type="button"
        @click="endTurn"
      >
        Next Question
      </button>
    </div>
  </div>
</template>
