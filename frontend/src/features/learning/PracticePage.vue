<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue';
import AppButton from '../../components/AppButton.vue';
import ButtonGroup from '../../components/ButtonGroup.vue';
import QuestionReview from '../../components/QuestionReview.vue';
import QuestionSetup from '../../components/QuestionSetup.vue';
import { useLessonIndex } from './lesson-index';
import { useActiveTime } from '../../active-time';
import { withTrack } from '../../lesson-link';
import { SITE_TITLE, pageTitle } from '../../page-title';
import { dateTimeText } from '../../progress';
import { countOf, mistakesHref, practiceHref, shareText, startPractice, statusOf, useLearningApi, type PracticeMode } from '../../learning';
import type { QuestionReviewData } from '../../components/question-review-types';

/**
One practice or review session: a question, its result with the reason, the
next one, then what the session changed. QUIZ-1173, QUIZ-1180, QUIZ-1183.

The server keeps the place. A reload, or a return next week, opens the first
question with no answer.
*/
const properties = defineProps<{
  hostAddress: string;
  sessionId: string;
  track?: string;
  /**
  Set when the page covers another screen. The way back is then an event.
  */
  backLabel?: string;
}>();

const emit = defineEmits<{ back: [] }>();

type Question = { key: string; text: string; setup: string; answers: string[] };
type Results = {
  answered: number;
  correct: number;
  corrected: number;
  open: number;
  claimsKept: number;
  claimsMissed: number;
  due: number;
  nextReviewAt: string | null;
  wrong: QuestionReviewData[];
};
type Session = { id: string; mode: PracticeMode; total: number; answered: number; question: Question | null; results: Results | null };
type Reply = { isCorrect: boolean; review: QuestionReviewData; answered: number; total: number; finished: boolean };

const TITLES: Record<PracticeMode, string> = { practice: 'Practice', review: 'Review', mixed: 'Mixed review' };

const api = useLearningApi(properties.hostAddress);
const lessonIndex = useLessonIndex(properties.hostAddress);
const activeTime = useActiveTime();

const practice = ref<Session>();
const reply = ref<Reply>();
const error = ref<string>();
const isSending = ref(false);
// What "Try again" repeats. Undefined when a second try cannot work.
const retry = ref<() => Promise<void>>();

// Each screen replaces the one before it, so the focus moves to its heading, or to the group of a question.
const heading = ref<HTMLElement>();
const focusHeading = async () => {
  await nextTick();
  heading.value?.focus();
};

const load = async () => {
  error.value = undefined;
  try {
    const loaded = await api.get<Session>(`/api/practice/${encodeURIComponent(properties.sessionId)}`);
    practice.value = loaded;
    reply.value = undefined;
    activeTime.restart();
    if (!properties.backLabel) {document.title = pageTitle(TITLES[loaded.mode]);}
    await focusHeading();
  } catch (error_) {
    const isMissing = statusOf(error_) === 404;
    error.value = isMissing ? 'This session does not exist for you now. It can belong to another account.' : 'The session did not load. Your answers are saved. Try again.';
    retry.value = isMissing ? undefined : load;
  }
};

const answer = async (index: number) => {
  const question = practice.value?.question;
  if (!question || isSending.value) {return;}
  isSending.value = true;
  error.value = undefined;
  try {
    const { status, body } = await api.post<Reply>(`/api/practice/${encodeURIComponent(properties.sessionId)}/answers`, { questionKey: question.key, answerIndex: index, activeMs: activeTime.elapsed() });
    if (status !== 200) {throw new Error(`Server error: ${status}`);}
    reply.value = body;
    await focusHeading();
  } catch {
    retry.value = () => answer(index);
    error.value = 'Your answer was not saved. Send it again.';
  } finally {
    isSending.value = false;
  }
};

const position = computed(() => {
  const answered = reply.value?.answered ?? (practice.value?.answered ?? 0) + 1;
  return { at: answered, of: reply.value?.total ?? practice.value?.total ?? 0 };
});

const reviewAgain = async () => {
  isSending.value = true;
  const started = await startPractice(api, { mode: 'review' });
  isSending.value = false;
  error.value = started.error;
  retry.value = reviewAgain;
  if (started.id) {globalThis.location.assign(practiceHref(started.id, properties.track));}
};

const trackHref = computed(() => withTrack('/', properties.track));

onMounted(load);
onUnmounted(() => {
  if (!properties.backLabel) {document.title = SITE_TITLE;}
});
</script>

<template>
  <div class="practice-page max-w-3xl mx-auto text-left">
    <div v-if="error" class="error-banner mb-4" role="alert">
      <span>{{ error }}</span>
      <button v-if="retry" type="button" class="error-dismiss" :disabled="isSending" @click="retry?.()">Try again</button>
    </div>

    <!-- Nothing below is drawn after a failed load, so the way out is here. -->
    <template v-if="error && !practice">
      <AppButton v-if="backLabel" class="practice-back" variant="secondary" @click="emit('back')">{{ backLabel }}</AppButton>
      <AppButton v-else class="practice-track" variant="secondary" :href="trackHref">Back to the track</AppButton>
    </template>

    <p v-if="!practice && !error" class="practice-loading text-text-secondary" role="status">Loading the session…</p>

    <!-- What the session changed. QUIZ-1183. -->
    <section v-else-if="practice?.results" class="practice-results">
      <h1 ref="heading" tabindex="-1" class="font-heading text-(length:--type-xl) font-bold mb-4 outline-none">{{ TITLES[practice.mode] }} complete</h1>
      <p v-if="practice.results.answered === 0" class="mb-4">The questions of this session are not available now. Your history is kept.</p>
      <p v-else class="practice-results__score text-2xl font-semibold tabular-nums mb-4">{{ shareText(practice.results) }} right</p>

      <ul class="practice-results__facts flex flex-col gap-1 mb-6">
        <template v-if="practice.mode === 'practice'">
          <li>{{ countOf(practice.results.corrected, 'mistake') }} corrected</li>
          <li>{{ countOf(practice.results.open, 'mistake') }} still open</li>
        </template>
        <template v-if="practice.mode === 'review'">
          <li>{{ countOf(practice.results.claimsKept, 'claim') }} remembered</li>
          <li>{{ countOf(practice.results.claimsMissed, 'claim') }} to practice more</li>
          <li>{{ countOf(practice.results.due, 'review') }} still due</li>
        </template>
        <li v-if="practice.results.nextReviewAt">Next review: {{ dateTimeText(practice.results.nextReviewAt) }}</li>
      </ul>

      <div class="flex flex-wrap gap-3 mb-8">
        <AppButton v-if="backLabel" class="practice-back" @click="emit('back')">{{ backLabel }}</AppButton>
        <template v-else>
          <AppButton v-if="practice.mode === 'review' && practice.results.due > 0" class="practice-again" :disabled="isSending" @click="reviewAgain">Review more</AppButton>
          <AppButton v-if="practice.mode === 'practice'" class="practice-mistakes" :href="mistakesHref({ from: track })">Back to your mistakes</AppButton>
          <AppButton class="practice-track" variant="secondary" :href="trackHref">Back to the track</AppButton>
        </template>
      </div>

      <template v-if="practice.results.wrong.length > 0">
        <h2 class="font-heading text-(length:--type-lg) font-bold mb-2">Your wrong answers</h2>
        <QuestionReview v-for="review in practice.results.wrong" :key="review.questionKey" :review="review" :lesson-index="lessonIndex" :host-address="hostAddress" why-after-answers />
      </template>
    </section>

    <template v-else-if="practice?.question">
      <div class="flex justify-between items-baseline gap-4 mb-6 text-(length:--type-sm)">
        <h1 class="practice-position font-semibold tabular-nums">{{ TITLES[practice.mode] }} · Question {{ position.at }} of {{ position.of }}</h1>
        <button v-if="backLabel" type="button" class="practice-leave text-link cursor-pointer" @click="emit('back')">Stop for now</button>
        <a v-else class="practice-leave text-link" :href="trackHref">Stop for now</a>
      </div>

      <!-- The result, the reason and the evidence at once. -->
      <section v-if="reply" class="practice-reply">
        <h2 ref="heading" tabindex="-1" class="practice-verdict text-xl font-bold mb-3 outline-none" :class="reply.isCorrect ? 'text-correct' : 'text-incorrect'">{{ reply.isCorrect ? 'Right' : 'Wrong' }}</h2>
        <QuestionReview :key="practice.question.key" :review="reply.review" :lesson-index="lessonIndex" :host-address="hostAddress" why-after-answers />
        <AppButton class="practice-next" @click="load">{{ reply.finished ? 'See what changed' : 'Next question' }}</AppButton>
      </section>

      <section v-else class="practice-question max-w-180">
        <!-- QUIZ-1344. A block is not valid inside a heading, so the group takes the focus. Its
             name is the setup and then the question. A block gives its label, and not its lines. -->
        <div ref="heading" tabindex="-1" role="group" aria-labelledby="practice-setup practice-question" class="mb-6 outline-none">
          <QuestionSetup v-if="practice.question.setup" id="practice-setup" :setup="practice.question.setup" />
          <h2 id="practice-question" class="font-heading">{{ practice.question.text }}</h2>
        </div>
        <div role="group" aria-label="Answer options">
          <ButtonGroup
            :key="practice.question.key"
            :buttons="practice.question.answers.map((label, index) => ({ id: String(index), label, variant: 'primary' as const, disabled: isSending }))"
            direction="vertical"
            max-width="max-w-180"
            gap="gap-y-2.5"
            @button-click="id => answer(Number(id))"
          />
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
/* QUIZ-1399. Only here, because the reviews show a setup in the same class. A
   block and a table set their own size and color, so they do not change. */
.practice-question :deep(.question-setup) {
  font-size: 1.1875rem;
  line-height: 1.5;
  color: var(--color-text-secondary);
}

.practice-question h2 {
  font-size: var(--type-question);
  font-weight: 700;
  line-height: 1.18;
  letter-spacing: -0.025em;
  text-wrap: balance;
}
</style>
