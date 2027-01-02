<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watchEffect } from 'vue';
import AppButton from '../../components/AppButton.vue';
import { playerId } from '../../player-identity';
import { useAuthSession } from '../../auth-session';
import { SITE_TITLE, pageTitle } from '../../page-title';
import { rememberedStep } from './lesson-steps';
import { startQuiz } from '../../start-quiz';
import { LOGIN_EXPIRED, SUBSCRIPTION_REQUIRED } from '../../billing';
import absentValues from '../../absent.json';
import { withTrack } from '../../lesson-link';
import SubjectCover from '../../components/SubjectCover.vue';
import QuizStatus from '../../components/QuizStatus.vue';
import TopicStatus from '../../components/TopicStatus.vue';
import { sentenceCase, topicState, type ProgressTopic, type QuizSummary } from '../../progress';

const { absent } = absentValues;

const properties = defineProps<{
  hostAddress: string;
  area: string;
  track?: string;
}>();

const emit = defineEmits<{
  gameCreated: [sessionId: string, questionerType: string, notice?: string, topic?: string];
}>();

type Summary = { id: string; title: string; questionCount: number; opening: string; minutes: number; group: string | null; status: 'completed' | 'started' | null; step?: number | null };
type Listing = { lessons: Summary[]; branchId: string | null; trackId: string | null };

const listing = ref<Listing>();
const loading = ref(true);
const error = ref<string>();

const session = useAuthSession();

const load = async () => {
  loading.value = true;
  error.value = undefined;
  try {
    // QUIZ-658. Identified the way the track is, so the list says what this player completed.
    const token = await session.token();
    const encodedArea = encodeURIComponent(properties.area);
    const player = playerId();
    const lessonsUrl = withTrack(`${properties.hostAddress}/api/lessons?area=${encodedArea}&player_id=${player}`, properties.track);
    const authorization = token ? [{ headers: { Authorization: `Bearer ${token}` } }] : [];
    const response = await fetch(lessonsUrl, ...authorization);
    if (!response.ok) {
      const message = `Server error: ${response.status}`;
      throw new Error(message);
    }
    listing.value = await response.json();
    // QUIZ-889. Awaited, so the sections do not change from groups to topics after the page draws.
    await loadBranchLabel();
  } catch {
    error.value = 'The lessons did not load. Check your connection, then try again.';
  } finally {
    loading.value = false;
  }
};

// QUIZ-678. The list API names the branch by id only, and the track holds its label.
// QUIZ-889. The track also holds the branch's quiz, its rating and its topics,
// read as this player so the header agrees with the branch card.
type Topic = ProgressTopic;
type Branch = {
  id: string;
  label: string;
  questionerType: string | null;
  topics?: Topic[];
  branchQuiz?: QuizSummary | null;
};
const branch = ref<Branch>();
const branchLabel = computed(() => branch.value?.label);
const progressHref = computed(() => withTrack(`?progress=${encodeURIComponent(properties.area)}`, properties.track));
const loadBranchLabel = async () => {
  const { branchId, trackId } = listing.value ?? {};
  if (!branchId || !trackId) {return;}
  try {
    const token = await session.token();
    const encodedTrack = encodeURIComponent(trackId);
    const player = playerId();
    const trackUrl = `${properties.hostAddress}/api/track?track=${encodedTrack}&player_id=${player}`;
    const authorization = token ? [{ headers: { Authorization: `Bearer ${token}` } }] : [];
    const response = await fetch(trackUrl, ...authorization);
    if (!response.ok) {return;}
    const track: { branches?: Branch[] } = await response.json();
    branch.value = track.branches?.find(candidate => candidate.id === branchId);
  } catch {
    // The heading stays "Lessons", and the page offers no quiz.
  }
};

// QUIZ-629. `#<group title>` from the results screen. The list arrives after
// the page loads, so the browser cannot jump to it alone. jsdom has no scrollIntoView.
const root = ref<HTMLElement>();

const scrollToLinkedGroup = async () => {
  let wanted: string;
  try {
    const fragment = globalThis.location.hash.slice(1);
    wanted = decodeURIComponent(fragment);
  } catch {
    return;
  }
  if (!wanted) {return;}
  await nextTick();
  // The data attribute holds the bank category as sent, because the heading shows it in sentence case. QUIZ-689.
  const groupTitles = root.value?.querySelectorAll<HTMLElement>('.lesson-group-title') ?? [];
  const headings = [...groupTitles];
  const heading = headings.find(h => h.dataset.group === wanted);
  heading?.scrollIntoView?.();
};

onMounted(async () => {
  await load();
  await scrollToLinkedGroup();
});

// QUIZ-584. The server sends the lessons in group order, so a section starts where the group changes.
// QUIZ-889. When the track names the topics, each topic is a section, also one
// with no lessons yet, so a branch whose lessons are not written still offers its quizzes.
const sections = computed(() => {
  const lessons = listing.value?.lessons ?? [];
  const topics = branch.value?.topics;
  if (topics?.length) {
    const topicSections = topics.map(topic => {
      const topicLessons = lessons.filter(lesson => lesson.group === topic.title);
      const topicSection = { title: topic.title as string | null, topic: topic as Topic | null, lessons: topicLessons };
      return topicSection;
    });
    return topicSections;
  }
  const result: { title: string | null; topic: Topic | null; lessons: Summary[] }[] = [];
  for (const lesson of lessons) {
    const [last] = result.slice(-1);
    const isSameGroup = last?.title === lesson.group;
    if (last && isSameGroup) {last.lessons.push(lesson);}
    else {result.push({ title: lesson.group, topic: absent, lessons: [lesson] });}
  }
  return result;
});

// QUIZ-675, QUIZ-1186. A started lesson opens where the player left it on any
// device, and a completed one on step 1. A lesson from before the server kept
// the step opens where this browser left it.
const lessonHref = (lesson: Summary) => {
  const trackId = listing.value?.trackId;
  const firstStepHref = withTrack(`?lesson=${lesson.id}`, trackId);
  if (lesson.status !== 'started') {return firstStepHref;}
  const step = lesson.step ?? rememberedStep(lesson.id);
  const resumeHref = withTrack(`?lesson=${lesson.id}&step=${step}`, trackId);
  return step > 1 ? resumeHref : firstStepHref;
};
// QUIZ-705. The tab names the branch once the track says what it is called.
watchEffect(() => {
  if (!listing.value) {return;}
  const heading = branchLabel.value ? `${branchLabel.value} lessons` : 'Lessons';
  document.title = pageTitle(heading);
});
onUnmounted(() => {
  document.title = SITE_TITLE;
});

// QUIZ-678. One way in: the first lesson in reading order that this player has not completed.
const nextUp = computed(() => {
  const firstUnfinished = listing.value?.lessons.find(lesson => lesson.status !== 'completed');
  return firstUnfinished;
});
const anyRead = computed(() => {
  const isAnyRead = listing.value?.lessons.some(lesson => lesson.status) ?? false;
  return isAnyRead;
});
const completedCount = computed(() => {
  const completedLessons = listing.value?.lessons.filter(lesson => lesson.status === 'completed');
  const count = completedLessons?.length ?? 0;
  return count;
});
const backHref = () => (listing.value?.trackId ? `?track=${listing.value.trackId}` : '/');

/**
QUIZ-1122. The topic quizzes taken, apart from the lessons. "Quiz N%" is gone:
it was the branch MMR as a share of its threshold, and it did not say so.
*/
const topicQuizCount = computed(() => {
  const topics = branch.value?.topics ?? [];
  const takenTopics = topics.filter(topic => topic.taken === true);
  return { taken: takenTopics.length, total: topics.length };
});

// QUIZ-889. A quiz on the whole branch, or on one topic: the same start, narrowed by one category.
const starting = ref<string | null>(absent);
const quizError = ref<string | null>(absent);
// QUIZ-890. Every section has this button, so its accessible name adds the topic.
// QUIZ-1115. A topic quiz taken at any score offers a retake.
const topicQuizLabel = (section: { title: string | null; topic: Topic | null }) => {
  if (starting.value === section.title) {return 'Starting…';}
  return section.topic?.taken ? 'Retake quiz' : 'Take quiz';
};
const branchQuizLabel = () => {
  if (starting.value === '') {return 'Starting…';}
  return branch.value?.branchQuiz ? 'Retake the subject quiz' : 'Take the subject quiz';
};
const startTopicQuiz = async (topic: string | null) => {
  const questionerType = branch.value?.questionerType;
  if (!questionerType) {return;}
  quizError.value = absent;
  starting.value = topic ?? '';
  try {
    const draftedTags = topic ? [topic] : [];
    const token = await session.token();
    const started = await startQuiz(properties.hostAddress, questionerType, draftedTags, token);
    if (started.sessionId) {
      const startedTopic = topic ?? undefined;
      emit('gameCreated', started.sessionId, questionerType, started.notice, startedTopic);
    }
    else {
      // QUIZ-1003. A subscriber whose login expired is anonymous to the server,
      // so the 402 is told as an expired login, not as a price.
      const isLoginExpired = !token && session.isAuthenticated.value && started.error === SUBSCRIPTION_REQUIRED;
      quizError.value = isLoginExpired ? LOGIN_EXPIRED : started.error;
    }
  } finally {
    starting.value = absent;
  }
};
</script>

<template>
  <section ref="root" class="lesson-list max-w-3xl mx-auto">
    <!-- QUIZ-709. Bars and cards in the places of what replaces them, so the page does not jump. -->
    <div v-if="loading" class="lesson-loading motion-safe:animate-pulse" role="status">
      <span class="sr-only">Loading the lessons…</span>
      <div class="h-5 w-32 rounded bg-border mb-2" />
      <div class="flex flex-col sm:flex-row gap-4 sm:gap-6">
        <div class="h-30 sm:h-43.75 sm:w-70 shrink-0 rounded-(--corner-lg) bg-border" />
        <div class="grow">
          <div class="h-9 sm:h-12 w-3/4 rounded bg-border mb-1" />
          <div class="h-5 w-36 rounded bg-border mb-4" />
          <div class="h-12.5 w-72 max-w-full rounded-full bg-border" />
        </div>
      </div>
      <ul class="flex flex-col gap-2 mt-6">
        <li v-for="row in 6" :key="row" class="h-8 rounded bg-border" />
      </ul>
    </div>

    <div v-else-if="!listing" class="error-banner" role="alert">
      <span>{{ error }}</span>
      <button type="button" class="error-dismiss" @click="load">Try again</button>
    </div>

    <template v-else>
      <!-- QUIZ-677. The way back sits above the first group, not under 35 cards. -->
      <a :href="backHref()" class="text-accent underline lesson-back inline-block text-(length:--type-sm) mb-2">
        {{ listing.trackId ? 'Back to the track' : 'Go to the start' }}
      </a>
      <!-- QUIZ-1403. The cover of the card that led here. 175 px keeps the whole drawing at 280 px wide. -->
      <div class="flex flex-col sm:flex-row gap-4 sm:gap-6">
        <div
          v-if="branch"
          class="lesson-list-cover h-30 sm:h-43.75 sm:w-70 shrink-0 overflow-hidden rounded-(--corner-lg)"
        >
          <SubjectCover
            class="h-full"
            :subject="branch.id"
          />
        </div>
        <div class="min-w-0 grow">
          <!-- QUIZ-694. The heading font, as on the results screens. -->
          <h1 class="font-heading text-(length:--type-xl) sm:text-(length:--type-2xl) leading-tight font-bold mb-1">{{ branchLabel ? `${branchLabel} lessons` : 'Lessons' }}</h1>
          <!-- QUIZ-889. The header and the branch quiz show also with no topics, so a
               bank with no categories (Fundamentals) can still be sat from here. -->
          <template v-if="sections.length > 0 || branch?.questionerType">
            <!-- QUIZ-889. The same two figures as the branch card on the track. -->
            <p class="lesson-list-completed text-(length:--type-sm) mb-1">
              {{ listing.lessons.length > 0 ? `Lessons ${completedCount} of ${listing.lessons.length}` : 'Lessons coming soon' }}<template v-if="topicQuizCount.total > 0"> · {{ topicQuizCount.taken }} of {{ topicQuizCount.total }} topic quizzes</template>
            </p>
            <!-- QUIZ-1126. Every measure apart, with how each is calculated. -->
            <a v-if="branch" :href="progressHref" class="lesson-list-progress text-accent underline inline-block text-(length:--type-sm) mb-4">See your progress</a>
            <div class="flex flex-wrap items-center gap-3 mb-2">
              <AppButton v-if="nextUp" :href="lessonHref(nextUp)" class="lesson-list-continue">
                {{ anyRead ? 'Continue' : 'Start' }}: {{ nextUp.title }} →
              </AppButton>
              <AppButton
                v-if="branch?.questionerType"
                variant="secondary"
                class="lesson-list-branch-quiz"
                :disabled="starting !== null"
                @click="startTopicQuiz(null)"
              >
                {{ branchQuizLabel() }}
              </AppButton>
            </div>
            <!-- QUIZ-1118. The button says whether the whole-branch quiz was taken; its score shows once, here. -->
            <QuizStatus v-if="branch?.branchQuiz" class="lesson-list-branch-status mb-2" :summary="branch.branchQuiz" label="Subject quiz" :scores-only="true" />
            <div v-if="quizError" class="error-banner" role="alert">
              <span>{{ quizError }}</span>
              <button type="button" class="error-dismiss" @click="quizError = null">Dismiss</button>
            </div>
          </template>
        </div>
      </div>
      <p v-if="sections.length === 0 && !branch?.questionerType" class="lesson-list-empty mb-4">No lessons yet</p>
      <template v-if="sections.length > 0">
        <!-- QUIZ-685. A flex gap does not collapse, so the groups sit 32 px apart. -->
        <div class="lesson-groups flex flex-col gap-8 mt-6">
        <div v-for="section in sections" :key="section.title ?? ''" class="lesson-group">
          <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-2">
            <div>
              <h2 v-if="section.title" :data-group="section.title" class="lesson-group-title font-heading text-(length:--type-lg) leading-snug font-bold scroll-mt-48 sm:scroll-mt-24">{{ sentenceCase(section.title) }}</h2>
              <!-- QUIZ-1134. The topic's state in an icon and a word. -->
              <TopicStatus v-if="section.topic" class="lesson-group-state" :state="topicState(section.topic)" />
              <!-- QUIZ-1115. The scores of a taken topic quiz. The button says whether it was taken. -->
              <QuizStatus v-if="section.topic?.quiz" class="lesson-group-quiz-status" :summary="section.topic.quiz" label="Quiz" :scores-only="true" />
              <!-- QUIZ-889. One dot for each lesson; the words say the same for a screen reader. -->
              <p v-if="section.lessons.length > 0" class="lesson-group-dots text-(length:--type-sm)">
                <span aria-hidden="true">
                  <span v-for="lesson in section.lessons" :key="lesson.id" :class="lesson.status === 'completed' ? 'text-accent' : 'text-text-secondary'">{{ lesson.status === 'completed' ? '●' : '○' }}</span>
                </span>
                <span class="sr-only">{{ section.lessons.filter(lesson => lesson.status === 'completed').length }} of {{ section.lessons.length }} lessons completed</span>
              </p>
            </div>
            <!-- One button: "Take quiz", or "Retake quiz" once taken at any score. -->
            <div v-if="branch?.questionerType && section.title">
              <AppButton
                variant="secondary"
                class="lesson-group-quiz"
                :aria-label="`${topicQuizLabel(section)}: ${sentenceCase(section.title)}`"
                :disabled="starting !== null"
                @click="startTopicQuiz(section.title)"
              >
                {{ topicQuizLabel(section) }}
              </AppButton>
            </div>
          </div>
          <p v-if="section.lessons.length === 0" class="lesson-group-soon text-text-secondary">Lessons coming soon</p>
          <!-- QUIZ-889. One short row a lesson: its status, its title, the belief of a lesson with a bet, and its read time. -->
          <ul v-else class="lesson-rows divide-y divide-border border-y border-border">
            <li v-for="lesson in section.lessons" :key="lesson.id" class="lesson-row" :class="{ 'lesson-row--completed': lesson.status === 'completed' }">
              <a :href="lessonHref(lesson)" class="lesson-list-title group flex items-baseline gap-3 py-2 text-accent">
                <span class="lesson-status w-20 shrink-0 text-(length:--type-sm)" :class="lesson.status === 'completed' ? 'lesson-status--completed font-semibold text-accent-hover' : 'text-text-secondary'">
                  <!-- QUIZ-1135. A lesson not completed shows an empty ring, named for a screen reader. -->
                  <svg v-if="lesson.status !== 'completed'" class="lesson-status-ring inline align-baseline relative top-px mr-1" width="12" height="12" viewBox="0 0 16 16" role="img" aria-label="Not completed">
                    <circle cx="8" cy="8" r="6.5" fill="none" stroke="var(--color-border-control)" stroke-width="2" />
                  </svg>{{ lesson.status === 'completed' ? '✓ Done' : lesson.status === 'started' ? 'Started' : lesson.id === nextUp?.id ? 'Next' : '' }}
                </span>
                <span class="min-w-0 grow">
                  <span class="lesson-row-title underline group-hover:text-accent-hover">{{ lesson.title }}</span>
                  <!-- QUIZ-1411. The curly quotes mark a belief. Any other opening is the first sentence of the text, and stays out of the row. -->
                  <span v-if="lesson.opening.startsWith('“')" class="lesson-row-belief block text-pretty text-(length:--type-sm) text-text-secondary">{{ lesson.opening }}</span>
                </span>
                <span class="lesson-list-minutes shrink-0 text-(length:--type-sm) text-text-secondary">{{ lesson.minutes }} min</span>
              </a>
            </li>
          </ul>
        </div>
        </div>
      </template>
    </template>
  </section>
</template>
