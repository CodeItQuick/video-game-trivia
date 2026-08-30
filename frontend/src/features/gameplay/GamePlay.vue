<script setup lang="ts">
import { ref, computed } from 'vue';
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

const currentCategory = ref('Default Category');
const currentQuestion = ref<string | (string | undefined)[]>('Default Question');
// The scenario the question asks about. Empty for banks whose stem carries it.
const currentSetup = ref('');
const totalQuestionsAnswered = ref(0);
const totalQuestionsNeeded = ref(quizDefinition.totalQuestions);
// True from the moment an answer is submitted until the next question has been
// asked. Every quiz auto-advances, so the options are replaced in place and a
// second click would otherwise land on a question nobody has read yet.
const answering = ref(false);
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
    currentSetup.value = askQuestionResponse?.setup || '';
    totalQuestionsAnswered.value = askQuestionResponse?.totalQuestionsAnswered || 0;
    totalQuestionsNeeded.value = askQuestionResponse?.totalQuestionsNeeded || quizDefinition.totalQuestions;
  } catch (e) {
    questionError.value = 'Failed to load question. Please try again.';
  }
};

const answerQuestion = async (answerIdx: number) => {
  if (answering.value) return;
  answering.value = true;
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

    totalQuestionsAnswered.value = answerQuestionResponse?.totalQuestionsAnswered || 0;

    // Every quiz advances straight to the next question. Answers are reviewed
    // together on the game-over screen, which is where the explanations and
    // citations are shown.
    await endTurn();
    await askQuestion();
  } catch (e) {
    actionError.value = 'Failed to submit answer. Please try again.';
  } finally {
    answering.value = false;
  }
};


const endTurn = async () => {
  actionError.value = null;
  try {
    // The rotated-player payload is no longer rendered anywhere, so the call is
    // made for its server-side effect and the body is discarded.
    const response = await fetch(`${props.hostAddress}/api/end-turn?session_id=${props.sessionId}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
  } catch (e) {
    actionError.value = 'Failed to advance turn. Please try again.';
  }
};

// Initialize question when component mounts
askQuestion();

</script>

<template>
  <div class="p-4">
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

    <!-- Likert Scale Progress -->
    <div v-if="!isMultipleChoice" class="flex justify-between items-center p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded mb-4 text-lg border border-purple-500/30">
      <span>Progress: {{ totalQuestionsAnswered }}/{{ totalQuestionsNeeded }} questions</span>
      <span class="text-purple-400 font-bold">🧠 Personality Assessment</span>
    </div>

    <!-- Question Display -->
    <div
      v-if="currentCategory !== 'Default Category'"
      class="my-4"
    >
      <div v-if="Array.isArray(currentQuestion) && currentQuestion[0] !== 'Default Question'">
        <p v-if="currentSetup" class="max-w-2xl mx-auto mb-3 text-xl leading-relaxed text-center">{{ currentSetup }}</p>
        <h3 class="mb-6 font-semibold text-center" :class="currentSetup ? 'text-base' : 'text-xl'">{{ currentQuestion[0] }}</h3>
        <div class="flex justify-center">
          <ButtonGroup
              :buttons="Array.from({ length: quizDefinition.answerCount }, (_, i) => ({
                id: String(i + 1),
                label: `(${String.fromCharCode(97 + i)}) ${currentQuestion[i + 1]}`,
                variant: 'primary' as const,
                disabled: answering
              }))"
              :direction="isMultipleChoice ? 'grid' : 'vertical'"
              max-width="max-w-2xl"
              gap="gap-y-3"
              @button-click="(id: string) => answerQuestion(Number(id))"
          />
        </div>
      </div>
    </div>
  </div>
</template>
