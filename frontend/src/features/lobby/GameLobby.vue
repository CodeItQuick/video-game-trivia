<template>
  <div class="lobby-page">
    <!-- Page Header -->
    <header class="lobby-header">
      <h1 class="lobby-title">Select Your Assessment</h1>
      <div class="lobby-title-bar" aria-hidden="true"></div>
      <p class="lobby-subtitle">Choose the quiz that matches your role.</p>
    </header>

    <!-- Quiz Grid -->
    <div v-if="!gameInstance" class="quiz-grid">
      <!-- Error banner -->
      <div
        v-if="error"
        class="error-banner"
        role="alert"
      >
        <span>{{ error }}</span>
        <button
          type="button"
          class="error-dismiss"
          @click="error = null"
        >
          Dismiss
        </button>
      </div>

      <!-- Quiz Cards -->
      <div
        v-for="quiz in playableQuizzes"
        :key="quiz.id"
        class="quiz-card"
      >
        <div class="quiz-card__accent-bar"></div>

        <div class="quiz-card__body">
          <!-- Left: emoji + label -->
          <div class="quiz-card__left">
            <span class="quiz-card__emoji" aria-hidden="true">{{ quiz.emoji }}</span>
            <h2 class="quiz-card__label">{{ quiz.label }}</h2>
          </div>

          <!-- Right: info chips -->
          <div class="quiz-card__chips">
            <span class="chip">{{ quiz.totalQuestions }} Questions</span>
            <span class="chip">~{{ estimatedTime(quiz) }} min</span>
            <span class="chip">{{ answerStyleLabel(quiz) }}</span>
          </div>
        </div>

        <button
          type="button"
          class="quiz-card__cta"
          :disabled="loadingQuizId === quiz.id"
          @click="requestNewInstance(quiz.questionerType, quiz.id)"
        >
          <span v-if="loadingQuizId === quiz.id" class="cta-spinner" aria-label="Loading"></span>
          <span v-else>Start Assessment</span>
          <span class="sr-only">{{ quiz.label }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { playableQuizzes } from '../../quiz-registry/quiz-registry';
import { playerId } from '../../player-identity';
import type { QuizDefinition } from '../../quiz-registry/quiz-registry';

const props = defineProps<{
  gameInstance: boolean;
  hostAddress: string;
}>();

const emit = defineEmits<{
  gameCreated: [sessionId: string, questionerType: string];
}>();

const error = ref<string | null>(null);
const loadingQuizId = ref<string | null>(null);

const estimatedTime = (quiz: QuizDefinition): number =>
  quiz.estimatedMinutes
    ?? (quiz.answerStyle === 'multiple-choice'
      ? quiz.totalQuestions * 2
      : quiz.totalQuestions);

const answerStyleLabel = (quiz: QuizDefinition): string =>
  quiz.answerStyle === 'multiple-choice' ? 'Multiple Choice' : 'Personality Assessment';

const requestNewInstance = async (questionerType: string, quizId: string) => {
  error.value = null;
  loadingQuizId.value = quizId;
  try {
    // The player id is what makes a second sitting new questions rather than a
    // rerun. QUIZ-074.
    const response = await fetch(
      `${props.hostAddress}/api/?questioner_type=${questionerType}&player_id=${playerId()}`,
    );
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    const gameInstanceResponse = await response.json();

    if (gameInstanceResponse?.bankExhausted) {
      error.value = 'You have answered every question in this quiz. Try another one.';
      return;
    }

    if (gameInstanceResponse?.gameInstanceMade && gameInstanceResponse?.sessionId) {
      emit('gameCreated', gameInstanceResponse.sessionId, questionerType);
    }
  } catch {
    error.value = 'Failed to start game. Please try again.';
  } finally {
    loadingQuizId.value = null;
  }
};
</script>

<style scoped>
.lobby-page {
  min-height: 100vh;
  background-color: var(--color-bg);
  padding-bottom: 64px;
}

/* ── Header ── */
.lobby-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 80px;
  padding-bottom: 40px;
  text-align: center;
}

.lobby-title {
  font-family: var(--font-heading);
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0 0 12px;
  line-height: 1.2;
}

.lobby-title-bar {
  width: 48px;
  height: 3px;
  background-color: var(--color-sage);
  border-radius: 2px;
  margin-bottom: 16px;
}

.lobby-subtitle {
  font-family: var(--font-body);
  font-size: 1rem;
  color: var(--color-text-secondary);
  margin: 0;
}

/* ── Grid ── */
.quiz-grid {
  max-width: 896px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

/* ── Error banner ── */
.error-banner {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background-color: var(--color-error-bg);
  border: 1px solid var(--color-error-border);
  border-radius: 8px;
  color: var(--color-error-text);
  font-family: var(--font-body);
  font-size: 0.9rem;
}

.error-dismiss {
  margin-left: 16px;
  padding: 4px 12px;
  background-color: var(--color-error-action);
  color: white;
  border: none;
  border-radius: 6px;
  font-family: var(--font-body);
  font-size: 0.8rem;
  cursor: pointer;
  transition: background-color 150ms ease;
}

.error-dismiss:hover {
  background-color: var(--color-error-action-hover);
}

/* ── Card ── */
.quiz-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  transition: transform 200ms ease, box-shadow 200ms ease;
}

.quiz-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
}

.quiz-card:hover .quiz-card__accent-bar {
  background-color: var(--color-rose);
}

.quiz-card__accent-bar {
  height: 4px;
  width: 100%;
  background-color: var(--color-sage);
  transition: background-color 200ms ease;
  flex-shrink: 0;
}

.quiz-card__body {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 24px;
  flex: 1;
  gap: 12px;
}

.quiz-card__left {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.quiz-card__emoji {
  font-size: 2.5rem;
  line-height: 1;
}

.quiz-card__label {
  font-family: var(--font-heading);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.3;
}

.quiz-card__chips {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex-shrink: 0;
  align-items: flex-end;
}

.chip {
  display: inline-block;
  padding: 2px 8px;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  font-family: var(--font-body);
  font-size: 0.72rem;
  color: var(--color-text-secondary);
  white-space: nowrap;
}

/* ── CTA button ── */
.quiz-card__cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 12px;
  min-height: 44px;
  background-color: var(--color-sage);
  color: white;
  border: none;
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 200ms ease;
}

.quiz-card__cta:hover:not(:disabled) {
  background-color: var(--color-sage-hover);
}

.quiz-card__cta:disabled {
  cursor: not-allowed;
  opacity: 0.8;
}

/* ── Spinner ── */
.cta-spinner {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: white;
  border-radius: 50%;
  animation: lobby-spin 0.6s linear infinite;
}

@keyframes lobby-spin {
  to { transform: rotate(360deg); }
}

/* ── Responsive ── */
@media (max-width: 640px) {
  .lobby-title {
    font-size: 1.8rem;
  }

  .quiz-grid {
    grid-template-columns: 1fr;
    padding: 0 16px;
  }

  .quiz-card__body {
    flex-direction: column;
  }

  .quiz-card__chips {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
  }
}
</style>
