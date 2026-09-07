<template>
  <div class="lobby-page">
    <!-- Page Header -->
    <header class="lobby-header">
      <h1 class="lobby-title">Select your assessment</h1>
      <div class="lobby-title-bar" aria-hidden="true"></div>
      <p class="lobby-subtitle">Choose the quiz that matches your role.</p>
      <!-- QUIZ-118. The flat list says nothing about how the quizzes relate.
           Guarded like the grid below it: a sitting in progress offers no way out. -->
      <button
        v-if="!gameInstance"
        type="button"
        id="open-track"
        class="lobby-track-link"
        @click="emit('openTrack')"
      >
        Or follow the Backend Developer track →
      </button>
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
        v-for="quiz in orderedQuizzes"
        :key="quiz.id"
        class="quiz-card"
      >
        <div class="quiz-card__body">
          <!-- Left: emoji + label -->
          <div class="quiz-card__left">
            <span class="quiz-card__emoji" aria-hidden="true">{{ quiz.emoji }}</span>
            <h2 class="quiz-card__label">{{ quiz.label }}</h2>
          </div>

          <!-- Right: info chips -->
          <div class="quiz-card__chips">
            <!-- QUIZ-085. A drop is only a reason to return if it is visible. -->
            <span v-if="isNew(quiz)" :id="`new-badge-${quiz.id}`" class="chip chip--new">New</span>
            <span class="chip">{{ quiz.totalQuestions }} Questions</span>
            <span class="chip">~{{ estimatedTime(quiz) }} min</span>
            <span class="chip">{{ answerStyleLabel(quiz) }}</span>
          </div>
        </div>

        <!-- QUIZ-078. Optional: picking nothing behaves exactly as before. -->
        <div v-if="quiz.answerStyle === 'multiple-choice'" class="quiz-card__topics">
          <button
            type="button"
            class="topics-toggle"
            :id="`topics-toggle-${quiz.id}`"
            @click="toggleTopics(quiz)"
          >
            {{ openPicker === quiz.id ? 'Hide topics' : 'Choose topics (optional)' }}
            <span v-if="picked[quiz.id]?.length" class="topics-count">
              {{ picked[quiz.id]!.length }} picked
            </span>
          </button>

          <div v-if="openPicker === quiz.id" :id="`topics-${quiz.id}`" class="topics-list">
            <p v-if="!topics[quiz.id]" class="topics-hint">Loading topics…</p>
            <p v-else class="topics-hint">Pick up to {{ maxTags }}. Anything else stays out of the sitting.</p>
            <button
              v-for="topic in topics[quiz.id] ?? []"
              :key="topic.tag"
              type="button"
              :id="`topic-${quiz.id}-${topic.tag}`"
              class="topic-chip"
              :class="{
                'topic-chip--picked': picked[quiz.id]?.includes(topic.tag),
                'topic-chip--short': tooFewLeft(topic),
              }"
              :title="tooFewLeft(topic) ? shortReason(topic) : undefined"
              :disabled="tooFewLeft(topic)
                || (!picked[quiz.id]?.includes(topic.tag) && (picked[quiz.id]?.length ?? 0) >= maxTags)"
              @click="togglePick(quiz.id, topic.tag)"
            >
              {{ topic.tag }} <span class="topic-chip__count">{{ topic.questions }}</span>
              <span v-if="tooFewLeft(topic)" class="sr-only">{{ shortReason(topic) }}</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          class="quiz-card__cta"
          :id="`start-${quiz.id}`"
          :disabled="loadingQuizId === quiz.id"
          @click="requestNewInstance(quiz.questionerType, quiz.id)"
        >
          <span v-if="loadingQuizId === quiz.id" class="cta-spinner" aria-hidden="true"></span>
          <span>{{ loadingQuizId === quiz.id ? 'Starting…' : 'Start assessment' }}</span>
          <span class="sr-only">{{ quiz.label }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { isNewlyReleased, playableQuizzes } from '../../quiz-registry/quiz-registry';
import { lastVisit, playerId, recordVisit } from '../../player-identity';
import { startQuiz } from '../../start-quiz';
import { useAuthSession } from '../../auth-session';
import type { QuizDefinition } from '../../quiz-registry/quiz-registry';

const props = defineProps<{
  gameInstance: boolean;
  hostAddress: string;
}>();

const emit = defineEmits<{
  gameCreated: [sessionId: string, questionerType: string, notice?: string];
  openTrack: [];
}>();

const session = useAuthSession();

const error = ref<string | null>(null);
const loadingQuizId = ref<string | null>(null);

// QUIZ-085. Read before this visit is recorded, so a bank released since the
// last one is still new on the screen the player is looking at.
const visitedBefore = lastVisit();
onMounted(() => recordVisit());

const isNew = (quiz: QuizDefinition): boolean => isNewlyReleased(quiz, new Date(), visitedBefore);

/** New banks first, and the rest in the order the registry lists them. */
const orderedQuizzes = computed(() =>
  [...playableQuizzes].sort((first, second) => Number(isNew(second)) - Number(isNew(first))),
);

// QUIZ-078. The picks live here and nowhere else: a drafted sitting stores
// nothing, so closing the tab forgets them.
interface Topic { tag: string; questions: number }
const topics = ref<Record<string, Topic[]>>({});
const picked = ref<Record<string, string[]>>({});
const openPicker = ref<string | null>(null);
const maxTags = ref(2);
// QUIZ-158. How many questions a sitting asks, so a topic holding fewer is
// offered as unpickable rather than refused after the player commits to it.
const questionsNeeded = ref(0);

const toggleTopics = async (quiz: QuizDefinition) => {
  openPicker.value = openPicker.value === quiz.id ? null : quiz.id;
  if (openPicker.value !== quiz.id || topics.value[quiz.id]) return;

  try {
    // QUIZ-158. Identified the same way the start request is, because the
    // counts are what this player can still be asked and not what the bank holds.
    const token = await session.token();
    const response = await fetch(
      `${props.hostAddress}/api/tags?questioner_type=${quiz.questionerType}&player_id=${playerId()}`,
      ...(token ? [{ headers: { Authorization: `Bearer ${token}` } }] : []),
    );
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    const body = await response.json();
    topics.value = { ...topics.value, [quiz.id]: body.tags ?? [] };
    maxTags.value = body.maxTags ?? maxTags.value;
    questionsNeeded.value = body.questionsNeeded ?? questionsNeeded.value;
  } catch {
    error.value = 'Failed to load the topics for this quiz.';
    openPicker.value = null;
  }
};

const tooFewLeft = (topic: Topic): boolean => topic.questions < questionsNeeded.value;

const shortReason = (topic: Topic): string =>
  `Only ${topic.questions} left for you, and a sitting asks ${questionsNeeded.value}.`;

const togglePick = (quizId: string, tag: string) => {
  const current = picked.value[quizId] ?? [];
  const next = current.includes(tag)
    ? current.filter(picked => picked !== tag)
    : [...current, tag].slice(0, maxTags.value);
  picked.value = { ...picked.value, [quizId]: next };
};

// A multiple-choice question takes about eighteen seconds, so a ten-question
// sitting is three minutes. It used to be costed at two minutes a question,
// which advertised every quiz in the lobby as twenty minutes long.
const MINUTES_PER_MULTIPLE_CHOICE_QUESTION = 0.3;

const estimatedTime = (quiz: QuizDefinition): number =>
  quiz.estimatedMinutes
    ?? (quiz.answerStyle === 'multiple-choice'
      ? Math.ceil(quiz.totalQuestions * MINUTES_PER_MULTIPLE_CHOICE_QUESTION)
      : quiz.totalQuestions);

const answerStyleLabel = (quiz: QuizDefinition): string =>
  quiz.answerStyle === 'multiple-choice' ? 'Multiple Choice' : 'Personality Assessment';

const requestNewInstance = async (questionerType: string, quizId: string) => {
  error.value = null;
  loadingQuizId.value = quizId;
  try {
    const started = await startQuiz(props.hostAddress, questionerType, picked.value[quizId] ?? [], await session.token());
    if (started.sessionId) emit('gameCreated', started.sessionId, questionerType, started.notice);
    else error.value = started.error;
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

.lobby-track-link {
  margin-top: 12px;
  padding: 8px;
  min-height: 44px;
  background: none;
  border: none;
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-sage);
  cursor: pointer;
}

.lobby-track-link:hover,
.lobby-track-link:focus-visible {
  text-decoration: underline;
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

/* The banner is a grid child, so it spans both columns. */
.error-banner {
  grid-column: 1 / -1;
}

/* ── Card ── */
.quiz-card {
  position: relative;
  cursor: pointer;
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

.quiz-card__body {
  display: flex;
  flex-direction: column;
  padding: 24px;
  flex: 1;
  gap: 12px;
}

.quiz-card__left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.quiz-card__emoji {
  font-size: 1.75rem;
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
  flex-wrap: wrap;
  gap: 6px;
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

/* Declared after .chip on purpose. Both selectors carry one class, so the
   later rule wins; above it the New badge rendered as a plain chip. */
.chip--new {
  background-color: var(--color-sage);
  border-color: var(--color-sage);
  color: white;
  font-weight: 600;
}

/* ── Topic picker ── */
/* Its own layer, so the stretched CTA in the next commit cannot swallow it. */
.quiz-card__topics {
  position: relative;
  z-index: 1;
  padding: 0 24px 16px;
  /* A deliberate hole in the card's hit target, so it must not take the card's
     pointer. Its own buttons set theirs back. */
  cursor: default;
}

.topics-toggle {
  background: none;
  border: none;
  padding: 0;
  font-family: var(--font-body);
  font-size: 0.8rem;
  color: var(--color-text-secondary);
  cursor: pointer;
  text-decoration: underline;
}

.topics-count {
  margin-left: 6px;
  color: var(--color-sage);
}

.topics-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.topics-hint {
  width: 100%;
  margin: 0;
  font-family: var(--font-body);
  font-size: 0.72rem;
  color: var(--color-text-secondary);
}

.topic-chip {
  padding: 3px 10px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background-color: var(--color-bg);
  font-family: var(--font-body);
  font-size: 0.72rem;
  color: var(--color-text-secondary);
  cursor: pointer;
}

.topic-chip--picked {
  background-color: var(--color-sage);
  border-color: var(--color-sage);
  color: white;
}

.topic-chip:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* QUIZ-158. Struck through, so a topic that cannot fill a sitting reads
   differently from one disabled only because the pick limit is reached. */
.topic-chip--short {
  text-decoration: line-through;
}

.topic-chip__count {
  opacity: 0.7;
}

/* ── CTA button ── */
/* Twelve quizzes are peers, so none of them holds the accent at rest: twelve
   full-strength bars marked nothing. The accent lands on the one card the
   player is pointing at, which is the only moment a primary action exists. */
.quiz-card__cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 12px;
  min-height: 44px;
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  border: none;
  border-top: 1px solid var(--color-border);
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 200ms ease, color 200ms ease;
}

.quiz-card__cta:hover:not(:disabled),
.quiz-card:hover .quiz-card__cta:not(:disabled) {
  background-color: var(--color-sage);
  color: white;
}

/* The keyboard indicator is a ring, not the hover accent. With the pointer
   resting on a card, an identical treatment says nothing about where focus
   sits. The offset is negative because .quiz-card clips overflow, so an
   outward ring would be cut off. */
.quiz-card__cta:focus-visible {
  outline: 2px solid var(--color-text-primary);
  outline-offset: -2px;
}

.quiz-card__cta:disabled {
  cursor: not-allowed;
  opacity: 0.8;
}

/* The card reads as one unit, so the whole surface starts the sitting rather
   than the bar at the foot of it. The button stays the only interactive
   element: it is unpositioned, so this stretches to the card instead. Wrapping
   the card in a button would swallow the topic picker's own buttons. */
.quiz-card__cta::before {
  content: "";
  position: absolute;
  inset: 0;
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

}
</style>
