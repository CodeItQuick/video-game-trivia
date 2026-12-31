<script setup lang="ts">
import { ref, computed } from 'vue';
import AppButton from '../../components/AppButton.vue';
import CoverPanel from '../../components/CoverPanel.vue';
import Statistics from './QuizStatistics.vue';
import QuestionHistory from './QuestionHistory.vue';
import WeakestTopicLessons from './WeakestTopicLessons.vue';
import SittingMistakes from '../learning/SittingMistakes.vue';
import { quizCover } from '../../components/quiz-cover';
import { quizDefinitionFor } from '../../quiz-registry/quiz-registry';

const properties = defineProps<{
  finalMmr: number;
  correctAnswers: number;
  sessionId: string;
  hostAddress: string;
  questionerType: string;
  /**
  QUIZ-890. The one topic this sitting was drafted to, when it was.
  */
  topic?: string | null;
}>();

const emit = defineEmits<{
  restart: [];
  replay: [];
  // QUIZ-1174. The id of a practice session over the wrong answers.
  practice: [sessionId: string];
}>();

const showStatistics = ref(false);
const showQuestionHistory = ref(false);

const quizDefinition = computed(() => {
  const definition = quizDefinitionFor(properties.questionerType);
  return definition;
});
const cover = computed(() => {
  const topicCover = quizCover(quizDefinition.value, properties.topic);
  return topicCover;
});

/**
QUIZ-890. The server records a pass at the same mark, in `topic-pass.js`.
*/
const TOPIC_PASS_MARK = 7;
const topicPassed = computed(() => properties.correctAnswers >= TOPIC_PASS_MARK);

const requestNewInstance = () => {
  emit('restart');
};

// QUIZ-628. "Quiz" is the one name for a sitting. A Likert survey keeps
// "assessment": it scores a style, not knowledge, and its play screen already
// calls it a Personality Assessment.
const heading = computed(() =>
  quizDefinition.value.answerStyle === 'likert' ? 'Assessment complete' : 'Quiz complete');
</script>

<template>
  <!-- QUIZ-1402. The two columns of the question screen, GamePlay.vue. -->
  <div class="grid grid-cols-1 gap-6 max-w-302 mx-auto lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16 lg:items-start">
    <CoverPanel v-bind="cover" />

    <div class="results max-w-180 text-left">
      <h1 class="text-3xl font-bold mb-4 font-heading enter-step enter-step--1">{{ heading }}</h1>
      <!-- The plain result comes first. A Likert quiz has no right answer. -->
      <p
        v-if="quizDefinition.answerStyle === 'multiple-choice'"
        id="right-answers"
        class="text-2xl font-semibold tabular-nums enter-step enter-step--1"
      >
        {{ correctAnswers }} of {{ quizDefinition.totalQuestions }} right
      </p>
      <!-- QUIZ-890. A topic quiz says its pass mark, so a 7 does not read as a pass. -->
      <p
        v-if="topic && quizDefinition.answerStyle === 'multiple-choice'"
        id="topic-result"
        class="text-lg mt-1 enter-step enter-step--1"
        :class="topicPassed ? 'text-accent-hover font-semibold' : 'text-text-secondary'"
      >
        {{ topicPassed ? 'Topic passed.' : `You need ${TOPIC_PASS_MARK} to pass this topic.` }}
      </p>

      <component
        :is="quizDefinition.gameOverComponent"
        class="enter-step enter-step--2"
        :final-mmr="finalMmr"
        :session-id="sessionId"
        :host-address="hostAddress"
      />

      <!-- One primary action. Reviewing the answers is what the sitting was for,
           so it takes the accent; the others stay neutral. -->
      <div class="flex flex-wrap gap-3 mt-8 enter-step enter-step--3">
        <AppButton @click="showQuestionHistory = true">
          Review your answers
        </AppButton>

        <AppButton
          variant="secondary"
          @click="showStatistics = true"
        >
          View detailed statistics
        </AppButton>

        <AppButton
          variant="secondary"
          @click="requestNewInstance"
        >
          Back to the track
        </AppButton>

        <!-- QUIZ-628. A new sitting of the same quiz, without the trip back. -->
        <AppButton
          id="play-again"
          variant="secondary"
          @click="emit('replay')"
        >
          Play again
        </AppButton>
      </div>

      <!-- QUIZ-1174. A survey has no wrong answer. -->
      <SittingMistakes
        v-if="quizDefinition.answerStyle === 'multiple-choice'"
        :sitting="properties.sessionId"
        :host-address="properties.hostAddress"
        :is-perfect="correctAnswers === quizDefinition.totalQuestions"
        @practice="id => emit('practice', id)"
      />

      <!-- QUIZ-629. Its own element, below the actions. -->
      <WeakestTopicLessons
        :session-id="properties.sessionId"
        :host-address="properties.hostAddress"
        :questioner-type="properties.questionerType"
      />
    </div>

    <!-- The dialogs keep their centered headings. -->
    <Statistics
      class="text-center"
      :show="showStatistics"
      :session-id="properties.sessionId"
      :host-address="properties.hostAddress"
      :questioner-type="properties.questionerType"
      @close="showStatistics = false"
    />

    <QuestionHistory
      class="text-center"
      :show="showQuestionHistory"
      :session-id="properties.sessionId"
      :host-address="properties.hostAddress"
      @close="showQuestionHistory = false"
    />
  </div>
</template>

<style scoped>
/* QUIZ-1402. The wrong answers center themselves. Here they start at the left
   edge of the other results. */
.results .sitting-mistakes {
  margin-inline: 0;
}

.results :deep(.sitting-mistakes__perfect) {
  text-align: left;
}

/* The one place the delight budget applies: this screen is the payoff of a
   sitting and is reached once per sitting, so a staggered entrance costs
   nothing on repeat use.
 
   A keyframe rather than a transition, because it is a staged sequence that
   runs once on mount. The three steps are the semantic chunks: the verdict,
   the result, then what to do next.
 
   Opt-in rather than leaning on the global guard. That guard shortens the
   duration but not the delay, which would leave each step invisible for its
   delay and then snap. */
@media (prefers-reduced-motion: no-preference) {
  @keyframes game-over-enter {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  .enter-step {
    animation: game-over-enter 320ms var(--ease-out) both;
  }

  .enter-step--2 {
    animation-delay: 80ms;
  }

  .enter-step--3 {
    animation-delay: 160ms;
  }
}
</style>
