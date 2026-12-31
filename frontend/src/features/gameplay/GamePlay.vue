<script setup lang="ts">
import { ref, computed, shallowRef } from 'vue';
import AppButton from '../../components/AppButton.vue';
import ButtonGroup from '../../components/ButtonGroup.vue';
import CoverPanel from '../../components/CoverPanel.vue';
import QuestionReview from '../../components/QuestionReview.vue';
import QuestionSetup from '../../components/QuestionSetup.vue';
import { quizCover } from '../../components/quiz-cover';
import { useActiveTime } from '../../active-time';
import { useLessonIndex } from '../learning/lesson-index';
import type { QuestionReviewData } from '../../components/question-review-types';
import { quizDefinitionFor } from '../../quiz-registry/quiz-registry';

const properties = defineProps<{
  sessionId: string;
  hostAddress: string;
  questionerType: string;
  /**
  QUIZ-1400. The one topic this sitting was drafted to, when it was.
  */
  topic?: string | null;
}>();

const emit = defineEmits<{
  gameOver: [finalMMR: number, correctAnswers: number];
  quit: [];
}>();

const quizDefinition = quizDefinitionFor(properties.questionerType);
const isMultipleChoice = computed(() => quizDefinition.answerStyle === 'multiple-choice');
// QUIZ-630. Names the quiz beside the progress count, so a player who comes
// back to the tab knows what they are playing. The ask-question `category` is
// not shown: it is a difficulty tier or an MBTI factor, so it adds noise or
// leaks the scoring.
const cover = computed(() => {
  const topicCover = quizCover(quizDefinition, properties.topic);
  return topicCover;
});

const currentCategory = ref('Default Category');
const currentQuestion = ref<string | (string | undefined)[]>('Default Question');
// The scenario the question asks about. Empty for banks whose stem carries it.
const currentSetup = ref('');
const totalQuestionsAnswered = ref(0);
const totalQuestionsNeeded = ref(quizDefinition.totalQuestions);
// True from the moment an answer is submitted until the reply shows, or until a
// survey has asked its next question, so a second click sends no second answer.
const answering = ref(false);
// QUIZ-1401. The result of the last answer, in place of its question. A survey has none.
type Reply = { review: QuestionReviewData; gameOver: boolean; finalMmr: number; correctAnswers: number };
const reply = ref<Reply>();
const verdict = computed(() => {
  const review = reply.value?.review;
  if (review?.userAnswerIndex === review?.correctAnswerIndex) {return { text: 'Right', color: 'text-correct' };}
  if ((review?.partialCredit ?? 0) > 0) {return { text: 'Partly right', color: 'text-amber' };}
  return { text: 'Wrong', color: 'text-incorrect' };
});
const lessonIndex = useLessonIndex(properties.hostAddress);
// The question and its result replace each other, so the focus moves to the new one.
const vFocus = { mounted: (element: HTMLElement) => element.focus() };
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
    reply.value = undefined;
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

    const isOver = Boolean(answerQuestionResponse?.gameOver);
    const finalMmr = answerQuestionResponse?.currentPlayerMMR || 0;
    const correctAnswers = answerQuestionResponse?.currentPlayerCoins || 0;
    // Absent when an answer is sent again after the quiz ended.
    const review = answerQuestionResponse?.questionReview;
    if (review && isMultipleChoice.value) {
      reply.value = { review, gameOver: isOver, finalMmr, correctAnswers };
      if (!isOver) {turnEnded.value = endTurn();}
      return;
    }

    if (isOver) {
      emit('gameOver', finalMmr, correctAnswers);
      return;
    }

    totalQuestionsAnswered.value = answerQuestionResponse?.totalQuestionsAnswered || 0;
    await endTurn();
    await askQuestion();
  } catch {
    actionError.value = 'Failed to submit answer. Please try again.';
  } finally {
    answering.value = false;
  }
};

// The next question waits for the turn to end.
const turnEnded = shallowRef(Promise.resolve());
const isMovingOn = ref(false);
const goOn = async () => {
  // The button keeps the focus while the reply fades out, so a repeated Enter
  // still arrives here, and would skip a question.
  if (!reply.value || isMovingOn.value) {return;}
  if (reply.value.gameOver) {
    emit('gameOver', reply.value.finalMmr, reply.value.correctAnswers);
    return;
  }
  isMovingOn.value = true;
  await turnEnded.value;
  await askQuestion();
  isMovingOn.value = false;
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
    // Deliberately not shown. The next question loads regardless, so the player
    // has nothing to try again.
    console.error('end-turn failed', error);
  }
};

// Initialize question when component mounts
void askQuestion();

</script>

<template>
  <div class="grid grid-cols-1 gap-4 max-w-290 mx-auto lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16 lg:items-start">
    <!-- Progress. Every quiz gets it: the multiple-choice path fetched these
         two numbers all along and rendered neither, so the player had no way
         to tell question two from question nine. -->
    <CoverPanel v-bind="cover">
      <p class="tabular-nums mb-2">
        Question {{ Math.min(totalQuestionsAnswered + 1, totalQuestionsNeeded) }} of {{ totalQuestionsNeeded }}
      </p>
      <div class="h-1 rounded-full bg-(--cover-mid) overflow-hidden">
        <div
          class="h-full bg-(--cover-highlight) transition-[width] duration-300"
          :style="{ width: `${(totalQuestionsAnswered / totalQuestionsNeeded) * 100}%` }"
        />
      </div>
    </CoverPanel>

    <div class="text-left">
      <!-- QUIZ-625. The only way out of a sitting. Each answer already
           counts on the branch, so leaving loses nothing but the result. -->
      <div class="flex justify-end lg:mb-4">
        <!-- After the last answer, the way out is the results. -->
        <button
          v-if="!reply?.gameOver"
          id="quit-quiz"
          type="button"
          class="text-link cursor-pointer"
          @click="emit('quit')"
        >
          Quit to the track
        </button>
      </div>

      <!-- Question load error with retry -->
      <div v-if="questionError && !reply" class="error-banner mb-4" role="alert">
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
      <div v-if="actionError" class="error-banner mb-4" role="alert">
        {{ actionError }}
      </div>

      <!-- Question Display -->
      <!-- Keyed on the stem or on its result, so answering swaps the block rather than mutating
           it in place. Options are replaced under a cursor that has not moved,
           and the fade is what says "this is a new question". -->
      <Transition v-if="currentCategory !== 'Default Category'" name="question" mode="out-in">
      <!-- QUIZ-1401. The result, the reason and the evidence at once. -->
      <section v-if="reply" key="reply" class="quiz-reply max-w-180">
        <h1 v-focus tabindex="-1" class="quiz-verdict text-xl font-bold mb-3 outline-none scroll-mt-48 sm:scroll-mt-24" :class="verdict.color">{{ verdict.text }}</h1>
        <!-- The review has its own 16 px inside, so this lines it up with the button. -->
        <QuestionReview class="-mx-4" :review="reply.review" :lesson-index="lessonIndex" :host-address="hostAddress" why-after-answers />
        <!-- Beside the button, which tries again. The top of the page is off screen here. -->
        <p v-if="questionError" class="error-banner mb-4" role="alert">{{ questionError }}</p>
        <AppButton class="quiz-next" :class="{ 'opacity-50': isMovingOn }" :aria-disabled="isMovingOn || undefined" @click="goOn">{{ reply.gameOver ? 'See your results' : 'Next question' }}</AppButton>
      </section>
      <div v-else-if="Array.isArray(currentQuestion) && currentQuestion[0] !== 'Default Question'" :key="String(currentQuestion[0])">
        <!-- QUIZ-1336. The setup comes first, as normal text. The question takes
             the emphasis, with a setup and without one. -->
        <div v-focus tabindex="-1" role="group" aria-labelledby="question-setup question" class="question-text max-w-180 mb-6 outline-none scroll-mt-48 sm:scroll-mt-24">
          <QuestionSetup v-if="currentSetup" id="question-setup" :setup="currentSetup" />
          <h1 id="question" class="text-2xl font-semibold font-heading leading-snug">{{ currentQuestion[0] }}</h1>
        </div>
        <!-- A named group: the options carry only their answer text now, so
             this is what identifies the set, to a screen reader and to a test. -->
        <div role="group" aria-label="Answer options">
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

.question-text h1 {
  font-size: var(--type-question);
  font-weight: 700;
  line-height: 1.18;
  letter-spacing: -0.025em;
  text-wrap: balance;
}
</style>
