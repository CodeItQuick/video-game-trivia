<script setup lang="ts">
import { ref, computed } from 'vue';
import ButtonGroup from '../../components/ButtonGroup.vue';
import QuestionReport from '../../components/QuestionReport.vue';
import QuestionSetup from '../../components/QuestionSetup.vue';
import { useActiveTime } from '../../active-time';
import type { QuestionReviewData } from '../../components/question-review-types';
import { quizDefinitionFor } from '../../quiz-registry/quiz-registry';

const properties = defineProps<{
  sessionId: string;
  hostAddress: string;
  questionerType: string;
}>();

const emit = defineEmits<{
  gameOver: [finalMMR: number, correctAnswers: number];
  quit: [];
}>();

const quizDefinition = quizDefinitionFor(properties.questionerType);
const isMultipleChoice = computed(() => quizDefinition.answerStyle === 'multiple-choice');
// QUIZ-630. Names the quiz beside the progress count, so a player who comes
// back to the tab knows what they are playing. The trailing "Quiz" repeats
// what the screen already says. The ask-question `category` is not shown: it
// is a difficulty tier or an MBTI factor, so it adds noise or leaks the scoring.
const quizName = quizDefinition.label.replace(/ Quiz$/, '');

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
// QUIZ-1243. The quiz moves on at once, so feedback is about the question before.
// It stays on its question while the player writes.
const lastAnswered = ref<QuestionReviewData>();
const isWritingFeedback = ref(false);
const activeTime = useActiveTime();
const questionError = ref<string>();
const actionError = ref<string>();

const askQuestion = async () => {
  questionError.value = undefined;
  try {
    const askQuestionUrl = `${properties.hostAddress}/api/ask-question?session_id=${properties.sessionId}`;
    const response = await fetch(askQuestionUrl);
    if (!response.ok) {
      const serverError = `Server error: ${response.status}`;
      throw new Error(serverError);
    }
    const askQuestionResponse = await response.json();
    console.log(askQuestionResponse);
    activeTime.restart();
    currentCategory.value = askQuestionResponse?.category || '';
    currentQuestion.value = askQuestionResponse?.question || '';
    currentSetup.value = askQuestionResponse?.setup || '';
    totalQuestionsAnswered.value = askQuestionResponse?.totalQuestionsAnswered || 0;
    totalQuestionsNeeded.value = askQuestionResponse?.totalQuestionsNeeded || quizDefinition.totalQuestions;
  } catch {
    questionError.value = 'Failed to load question. Please try again.';
  }
};

const answerQuestion = async (answerIndex: number) => {
  if (answering.value) {return;}
  answering.value = true;
  actionError.value = undefined;
  try {
    const answerQuestionUrl = `${properties.hostAddress}/api/answer-question?answer_idx=${answerIndex}&session_id=${properties.sessionId}&active_ms=${activeTime.elapsed()}`;
    const response = await fetch(answerQuestionUrl);
    if (!response.ok) {
      const serverError = `Server error: ${response.status}`;
      throw new Error(serverError);
    }
    const answerQuestionResponse = await response.json();
    console.log(answerQuestionResponse);

    if (answerQuestionResponse?.gameOver) {
      const finalMmr = answerQuestionResponse?.currentPlayerMMR || 0;
      const correctAnswers = answerQuestionResponse?.currentPlayerCoins || 0;
      emit('gameOver', finalMmr, correctAnswers);
      return;
    }

    totalQuestionsAnswered.value = answerQuestionResponse?.totalQuestionsAnswered || 0;
    if (!isWritingFeedback.value) {lastAnswered.value = answerQuestionResponse?.questionReview;}

    // Every quiz advances straight to the next question. Answers are reviewed
    // together on the game-over screen, which is where the explanations and
    // citations are shown.
    await endTurn();
    await askQuestion();
  } catch {
    actionError.value = 'Failed to submit answer. Please try again.';
  } finally {
    answering.value = false;
  }
};


const endTurn = async () => {
  actionError.value = undefined;
  try {
    // The rotated-player payload is no longer rendered anywhere, so the call is
    // made for its server-side effect and the body is discarded.
    const endTurnUrl = `${properties.hostAddress}/api/end-turn?session_id=${properties.sessionId}`;
    const response = await fetch(endTurnUrl);
    if (!response.ok) {
      const serverError = `Server error: ${response.status}`;
      throw new Error(serverError);
    }
  } catch (error) {
    // Deliberately not shown. There is no turn-advance control, so "try again"
    // named an action the player cannot take, and the next question loads
    // regardless, leaving a stale banner over a working screen.
    console.error('end-turn failed', error);
  }
};

// Initialize question when component mounts
void askQuestion();

</script>

<template>
  <div class="max-w-3xl mx-auto px-4 py-8">
    <!-- Question load error with retry -->
    <div v-if="questionError" class="error-banner mb-4">
      <span>{{ questionError }}</span>
      <button
        type="button"
        class="error-dismiss"
        @click="askQuestion"
      >
        Retry
      </button>
    </div>

    <!-- Action error (answer / end-turn) -->
    <div v-if="actionError" class="error-banner mb-4">
      {{ actionError }}
    </div>

    <!-- Progress. Every quiz gets it: the multiple-choice path fetched these
         two numbers all along and rendered neither, so the player had no way
         to tell question two from question nine. -->
    <div class="max-w-2xl mx-auto mb-8">
      <div class="flex justify-between items-baseline mb-2">
        <span class="text-sm font-semibold tabular-nums">
          {{ quizName }}
          <span class="font-normal text-text-secondary" aria-hidden="true">·</span>
          Question {{ Math.min(totalQuestionsAnswered + 1, totalQuestionsNeeded) }}
          <span class="font-normal text-text-secondary">of {{ totalQuestionsNeeded }}</span>
        </span>
        <span class="flex items-baseline gap-4">
          <span v-if="!isMultipleChoice" class="text-sm text-text-secondary">Personality Assessment</span>
          <!-- QUIZ-625. The only way out of a sitting. Each answer already
               counts on the branch, so leaving loses nothing but the result. -->
          <button
            id="quit-quiz"
            type="button"
            class="text-sm text-accent underline cursor-pointer"
            @click="emit('quit')"
          >Quit to the track</button>
        </span>
      </div>
      <div class="h-1.5 w-full rounded-full bg-border overflow-hidden">
        <div
          class="h-full bg-accent transition-[width] duration-300"
          :style="{ width: `${(totalQuestionsAnswered / totalQuestionsNeeded) * 100}%` }"
        />
      </div>
    </div>

    <!-- Question Display -->
    <div
      v-if="currentCategory !== 'Default Category'"
      class="my-4"
    >
      <!-- Keyed on the stem, so answering swaps the block rather than mutating
           it in place. Options are replaced under a cursor that has not moved,
           and the fade is what says "this is a new question". -->
      <Transition name="question" mode="out-in">
      <div v-if="Array.isArray(currentQuestion) && currentQuestion[0] !== 'Default Question'" :key="String(currentQuestion[0])">
        <!-- QUIZ-1336. The setup comes first, as normal text. The question takes
             the emphasis, with a setup and without one. -->
        <div class="question-text max-w-180 mx-auto mb-6 text-left">
          <QuestionSetup v-if="currentSetup" :setup="currentSetup" />
          <h3 class="text-2xl font-semibold font-heading leading-snug">{{ currentQuestion[0] }}</h3>
        </div>
        <!-- A named group: the options carry only their answer text now, so
             this is what identifies the set, to a screen reader and to a test. -->
        <div class="flex justify-center" role="group" aria-label="Answer options">
          <ButtonGroup
              :buttons="Array.from({ length: quizDefinition.answerCount }, (_, i) => ({
                id: String(i + 1),
                label: String(currentQuestion[i + 1]),
                variant: 'primary' as const,
                disabled: answering
              }))"
              direction="vertical"
              max-width="max-w-180"
              gap="gap-y-2.5"
              @button-click="(id: string) => answerQuestion(Number(id))"
          />
        </div>
      </div>
      </Transition>
    </div>

    <QuestionReport
      v-if="isMultipleChoice && lastAnswered?.questionKey && lastAnswered.questionerType"
      :key="lastAnswered.questionKey"
      class="max-w-2xl mx-auto mt-12"
      :host-address="hostAddress"
      :questioner-type="lastAnswered.questionerType"
      :question-key="lastAnswered.questionKey"
      :setup="lastAnswered.setup"
      :question-text="lastAnswered.questionText"
      label="Give feedback on the last question"
      @writing="isWriting => { isWritingFeedback = isWriting; }"
    />
  </div>
</template>

<style scoped>
/* QUIZ-1399. Only here, because the reviews show a setup in the same class. A
   block and a table set their own size and color, so they do not change. */
.question-text :deep(.question-setup) {
  font-size: 1.1875rem;
  line-height: 1.5;
  color: var(--color-text-secondary);
}

.question-text h3 {
  font-size: var(--type-question);
  font-weight: 700;
  line-height: 1.18;
  letter-spacing: -0.025em;
  text-wrap: balance;
}
</style>
