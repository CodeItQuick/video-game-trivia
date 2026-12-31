<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import AppButton from '../../components/AppButton.vue';
import StudySettings from './StudySettings.vue';
import { withTrack } from '../../lesson-link';
import { dateTimeText, sentenceCase } from '../../progress';
import { countOf, mistakesHref, practiceHref, startPractice, timeZone, useLearningApi, type PracticeMode } from '../../learning';
import type { Activity, LearningResponse } from './learning-types';

/**
QUIZ-1187. One thing to do next above the branches, the reason for it, and the
numbers behind it.
*/
const properties = defineProps<{
  hostAddress: string;
  trackId: string;
  /**
  True while a quiz starts anywhere on the page.
  */
  starting: boolean;
  /**
  The lesson that the panel above names. QUIZ-1396.
  */
  namedLessonId?: string;
}>();

const emit = defineEmits<{
  startQuiz: [questionerType: string, topic?: string];
  reset: [];
}>();

const api = useLearningApi(properties.hostAddress);
const learning = ref<LearningResponse>();
const loadError = ref(false);
const actionError = ref<string>();
// What "Try again" repeats after a failure.
const failedAction = ref<() => Promise<void>>();
const isBusy = ref(false);
const shown = ref(0);

const load = async () => {
  loadError.value = false;
  try {
    learning.value = await api.get<LearningResponse>('/api/learning', { track: properties.trackId, tz: timeZone() });
    shown.value = 0;
  } catch {
    loadError.value = true;
  }
};
onMounted(load);

const activity = computed(() => {
  const activities = learning.value?.activities ?? [];
  return activities[shown.value % activities.length];
});
// QUIZ-1396. On a first visit the panel above already offers this lesson, so a
// second button for it would only ask the player to choose.
const isNamedAbove = computed(() => {
  const { kind, lessonId, step = 1 } = activity.value ?? {};
  return learning.value?.isNew === true && kind === 'lesson' && step === 1 && lessonId === properties.namedLessonId;
});
const continueWith = computed(() => {
  const next = learning.value?.continueWith;
  // The panel above already offers a lesson that is not begun.
  const isInPanel = (next?.step ?? 1) === 1 && next?.lessonId === properties.namedLessonId;
  if (isInPanel) {return;}
  return next && next.id !== activity.value?.id ? next : undefined;
});

const MODES: Partial<Record<Activity['kind'], PracticeMode>> = { review: 'review', practice: 'practice', mixed: 'mixed' };
const QUIZ_KINDS = new Set<Activity['kind']>(['topic-quiz', 'branch-quiz']);

/**
Where an activity opens. Undefined when a button starts it instead.
*/
const hrefOf = ({ kind, lessonId, step = 1, sessionId, branchId, topic }: Activity): string | undefined => {
  if (kind === 'session') {return practiceHref(sessionId!, properties.trackId);}
  if (kind === 'lesson') {return withTrack(step > 1 ? `?lesson=${lessonId}&step=${step}` : `?lesson=${lessonId}`, properties.trackId);}
  if (kind === 'study') {return topicHref(branchId!, topic!);}
  return undefined;
};
const topicHref = (branchId: string, topic: string) => {
  const area = branchId.replaceAll('-', '_');
  const chapterHref = withTrack(`?lessons=${area}`, properties.trackId);
  return `${chapterHref}#${encodeURIComponent(topic)}`;
};

const startSession = async (mode: PracticeMode, size?: number) => {
  isBusy.value = true;
  actionError.value = undefined;
  const started = await startPractice(api, { mode, size });
  isBusy.value = false;
  actionError.value = started.error;
  failedAction.value = () => startSession(mode, size);
  if (started.id) {globalThis.location.assign(practiceHref(started.id, properties.trackId));}
};

const start = (chosen: Activity) => {
  const mode = MODES[chosen.kind];
  if (mode) {return startSession(mode, chosen.count);}
  emit('startQuiz', chosen.questionerType!, chosen.topic);
};

const startLabel = (chosen: Activity) => {
  if (isBusy.value || properties.starting) {return 'Starting…';}
  if (chosen.kind === 'lesson') {return (chosen.step ?? 1) > 1 ? 'Continue the lesson' : 'Start the lesson';}
  if (chosen.kind === 'session') {return 'Continue';}
  if (chosen.kind === 'study') {return 'Open the lessons';}
  return QUIZ_KINDS.has(chosen.kind) ? 'Take the quiz' : 'Start';
};

const placeOf = ({ topic, branch }: Activity) => [topic && sentenceCase(topic), branch].filter(Boolean).join(', ');

const save = async (changes: Record<string, unknown>) => {
  isBusy.value = true;
  actionError.value = undefined;
  try {
    const { status } = await api.post('/api/learning-settings', { ...changes, tz: timeZone() });
    if (status !== 200) {throw new Error(`Server error: ${status}`);}
    await load();
  } catch {
    actionError.value = 'Your choice was not saved.';
    failedAction.value = () => save(changes);
  } finally {
    isBusy.value = false;
  }
};

// The button stays enabled, because a disabled one drops the keyboard focus.
const dismiss = (chosen: Activity) => {
  if (!isBusy.value) {void save({ dismiss: chosen.id });}
};

const PATH_WORDS = { weak: 'Needs work', known: 'Known', next: 'Next', later: 'Later' };
</script>

<template>
  <section v-if="!isNamedAbove" class="learning max-w-3xl text-left" aria-labelledby="learning-heading">
    <div v-if="loadError" class="error-banner" role="alert">
      <span>Your next step did not load. The subjects below still work.</span>
      <button type="button" class="error-dismiss" @click="load">Try again</button>
    </div>
    <p v-else-if="!learning" class="learning-loading text-text-secondary" role="status">Finding your next step…</p>

    <template v-else>
      <div class="learning-next p-5 rounded-lg border border-border bg-surface">
        <h2 id="learning-heading" class="text-(length:--type-xs) font-semibold uppercase tracking-wide text-accent-text">{{ learning.isNew ? 'Start here' : 'Do this next' }}</h2>
        <template v-if="activity">
          <div aria-live="polite">
            <p class="learning-next__title font-heading text-(length:--type-lg) font-bold mt-1">{{ activity.title }}</p>
            <p v-if="placeOf(activity)" class="learning-next__place text-(length:--type-sm) text-text-secondary">{{ placeOf(activity) }}</p>
            <p class="learning-next__reason mt-2">{{ activity.reason }} <span class="text-text-secondary">About {{ countOf(activity.minutes, 'minute') }}.</span></p>
          </div>
          <div class="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4">
            <AppButton v-if="hrefOf(activity)" class="learning-next__go" variant="secondary" :href="hrefOf(activity)">{{ startLabel(activity) }}</AppButton>
            <AppButton v-else class="learning-next__go" variant="secondary" :disabled="isBusy || starting" @click="start(activity)">{{ startLabel(activity) }}</AppButton>
            <AppButton v-if="learning.activities.length > 1" class="learning-next__another" variant="text" @click="shown += 1">Show another</AppButton>
            <AppButton class="learning-next__dismiss" variant="text" :aria-label="`Not today: ${activity.title}`" @click="dismiss(activity)">Not today</AppButton>
          </div>
        </template>
        <div v-else class="learning-next__empty mt-1">
          <template v-if="learning.dismissed > 0">
            <p class="mb-3">You put every suggestion aside for today.</p>
            <AppButton class="learning-next__restore" variant="secondary" :disabled="isBusy" @click="save({ showDismissed: true })">Show them again</AppButton>
          </template>
          <p v-else>There is nothing to suggest now. Choose any subject below.</p>
        </div>
        <div v-if="actionError" class="error-banner mt-3" role="alert">
          <span class="learning-error">{{ actionError }}</span>
          <button type="button" class="error-dismiss" @click="failedAction?.()">Try again</button>
        </div>
      </div>

      <p v-if="continueWith" class="learning-continue mt-3 text-(length:--type-sm)">
        <a v-if="hrefOf(continueWith)" class="text-link" :href="hrefOf(continueWith)">Continue: {{ continueWith.title }}</a>
        <AppButton v-else variant="text" :disabled="isBusy || starting" @click="start(continueWith)">Continue: {{ continueWith.title }}</AppButton>
        <span class="text-text-secondary"> · {{ placeOf(continueWith) }} · {{ countOf(continueWith.minutes, 'minute') }}{{ (continueWith.step ?? 1) > 1 ? ' left' : '' }}</span>
      </p>

      <ul v-if="!learning.isNew" class="learning-numbers mt-4 flex flex-col gap-1 text-(length:--type-sm)">
        <li class="learning-numbers__mistakes">
          <a class="text-link tabular-nums" :href="mistakesHref({ status: 'open', from: trackId })">{{ countOf(learning.openMistakes, 'open mistake') }}</a>
        </li>
        <li class="learning-numbers__reviews flex flex-wrap items-center gap-x-3">
          <a class="text-link tabular-nums" :href="withTrack('?reviews', trackId)">{{ countOf(learning.reviews.due, 'review') }} due<span v-if="learning.reviews.overdue > 0" class="learning-numbers__overdue">, {{ learning.reviews.overdue }} overdue by a day or more</span></a>
          <span v-if="learning.reviews.due === 0 && learning.reviews.nextReviewAt" class="learning-numbers__next">Next review: {{ dateTimeText(learning.reviews.nextReviewAt) }}</span>
          <AppButton v-if="learning.reviews.due > 0 && activity?.kind !== 'review'" class="learning-numbers__start" variant="text" :disabled="isBusy" @click="startSession('review')">Start a review</AppButton>
        </li>
        <li v-if="learning.settings.dailyTarget" class="learning-numbers__target">
          <a class="text-link tabular-nums" :href="withTrack('?reviews', trackId)">Today: {{ learning.reviews.reviewedToday }} of {{ countOf(learning.settings.dailyTarget, 'review') }}</a>
        </li>
      </ul>

      <details v-if="learning.settings.path === 'personal' && learning.path.length > 0" class="learning-path mt-4 text-(length:--type-sm)" open>
        <summary class="cursor-pointer font-semibold py-2">Your path, weak topics first</summary>
        <ol class="mt-2 flex flex-col">
          <li v-for="topic in learning.path" :key="`${topic.branchId} ${topic.topic}`" class="py-2 border-b border-border">
            <a v-if="topic.state !== 'later'" class="text-link" :href="topicHref(topic.branchId, topic.topic)">{{ sentenceCase(topic.topic) }}</a>
            <span v-else>{{ sentenceCase(topic.topic) }}</span>
            <span class="text-text-secondary">, {{ topic.branch }} · {{ PATH_WORDS[topic.state] }} · {{ topic.lessonsCompleted }}/{{ topic.lessonCount }} lessons</span>
            <p class="learning-path__reason">{{ topic.reason }}</p>
          </li>
        </ol>
      </details>

      <StudySettings v-if="!learning.isNew" class="mt-4" :host-address="hostAddress" :settings="learning.settings" @save="save" @reset="emit('reset')" />
    </template>
  </section>
</template>
