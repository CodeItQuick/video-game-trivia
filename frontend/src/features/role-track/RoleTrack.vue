<template>
  <div class="track-page">
    <header class="track-header">
      <div>
        <h1 class="track-title">{{ track?.label ?? 'Role track' }}</h1>
        <p v-if="track" class="track-subtitle">{{ subtitle }}</p>
      </div>

      <!-- QUIZ-132. One sitting crosses the whole role. QUIZ-1395. It stays
           secondary: the way in is a subject, and the page has one filled button. -->
      <div v-if="!loading && track" class="track-test">
        <AppButton id="start-role-test" variant="secondary" :disabled="starting === ROLE_TEST" @click="startRoleTest">
          {{ starting === ROLE_TEST ? 'Starting…' : 'Take the 10-question test' }}
        </AppButton>
        <p class="track-test__note">
          Ten questions drawn from across the role. No account needed.
        </p>
        <!-- QUIZ-1125. The role test keeps its own history, apart from every branch quiz. -->
        <QuizStatus v-if="track.roleTest" class="track-test__status" :summary="track.roleTest" label="Role test" />
      </div>
    </header>

    <!-- QUIZ-1187. What to do next, above the branches. -->
    <LearningDashboard
      v-if="!loading && track"
      class="mb-8"
      :host-address="properties.hostAddress"
      :track-id="track.id"
      :starting="starting !== undefined"
      @start-quiz="(type, topic) => startType(DASHBOARD_QUIZ, type, topic ? [topic] : [])"
      @reset="load"
    />

    <!-- QUIZ-953, QUIZ-954. Shown only where billing is configured. -->
    <div v-if="!loading && track?.billing?.enabled" class="track-billing">
      <p v-if="isReturnFromCheckout" class="track-billing__note" role="status">{{ CHECKOUT_RETURNED }}</p>
      <!-- QUIZ-972. With no token the server cannot see the subscription, so the
           page offers the login, not the price. -->
      <template v-if="isLoginExpired">
        <AppButton id="log-in-again" variant="secondary" :disabled="redirecting" @click="startLogin">
          {{ redirecting ? 'Opening…' : 'Log in again' }}
        </AppButton>
      </template>
      <template v-else-if="track.billing.subscribed || track.billing.paymentDue">
        <p v-if="track.billing.paymentDue" class="track-billing__note" role="status">{{ PAYMENT_DUE }}</p>
        <AppButton id="manage-subscription" variant="secondary" :disabled="redirecting" @click="openPortal">
          {{ redirecting ? 'Opening…' : 'Manage subscription' }}
        </AppButton>
      </template>
      <template v-else>
        <p class="track-billing__note">{{ SUBSCRIPTION_OFFER }}</p>
        <AppButton id="subscribe" variant="secondary" :disabled="redirecting" @click="subscribe">
          {{ redirecting ? 'Opening…' : session.isAuthenticated.value ? 'Subscribe' : 'Log in to subscribe' }}
        </AppButton>
      </template>
    </div>

    <p v-if="loading" class="track-status">Loading the track…</p>

    <div v-else-if="!track" class="error-banner" role="alert">
      <span>{{ error }}</span>
      <button type="button" class="error-dismiss" @click="load">Try again</button>
    </div>

    <div v-else class="track-body">
      <!-- A sitting that would not start. The track itself loaded, so the
           banner sits above it rather than replacing it. -->
      <div v-if="error" class="error-banner" role="alert">
        <span>{{ error }}</span>
        <button type="button" class="error-dismiss" @click="error = null">Dismiss</button>
      </div>

      <!-- QUIZ-655. One list in the track's recommended order, two cards a
           row, read left to right. The position is the order, so no card
           carries a number. The order is a recommendation and the track is
           still a graph, so the "After ..." text in each card states the real
           edges (QUIZ-146). -->
      <ol class="track-list">
          <li
            v-for="branch in track.branches"
            :id="`branch-${branch.id}`"
            :key="branch.id"
            class="branch"
            :class="{
              'branch--unbuilt': !branch.built,
              'branch--complete': branch.progress?.complete,
              'branch--next': branch.id === nextStepId,
            }"
          >
            <!-- QUIZ-1119. The card is no longer one link: its heading opens the
                 chapter, and each topic and lesson inside it has its own link.
                 No link sits inside another. -->
            <div class="branch__main">
              <div class="branch__top">
                <SubjectCover class="branch__cover" :subject="branch.id" />
                <!-- QUIZ-656, QUIZ-888. Said in words, so the accent is not the message. -->
                <span v-if="branch.id === nextStepId" class="branch__next">Next step</span>
                <div class="branch__head">
                  <h2 class="branch__label"><a class="branch__link" :href="chapterHref(branch)">{{ branch.label }}</a></h2>
                  <span class="branch__chevron" aria-hidden="true">›</span>
                </div>
                <!-- QUIZ-121. Without it the node is a picture and a number. -->
                <p v-if="measures(branch)" class="branch__measures">{{ measures(branch) }}</p>
                <p v-if="branch.dependsOn.length > 0" class="branch__after">
                  After {{ branch.dependsOn.map(labelFor).join(' and ') }}
                </p>
                <span v-if="!branch.built" class="chip chip--unbuilt">No bank yet</span>
                <!-- QUIZ-953. Said in words, so the lock is not an icon alone. -->
                <span v-if="branch.locked" class="chip chip--unbuilt">Subscribers only</span>
                <!-- QUIZ-152. Complete says so in words, not by the border alone. -->
                <span v-if="branch.progress?.complete" class="chip chip--complete">✓ Complete</span>

                <!-- QUIZ-1119. Lessons and topic quizzes, counted apart. -->
                <p class="branch__progress">{{ branchTotals(branch) }}</p>
              </div>

              <!-- QUIZ-1119. One row a topic: its name, its count, its latest score and
                   one quiz button, over one bar a lesson. -->
              <ul v-if="topicsOf(branch).length > 0" class="branch__topics">
                <li v-for="topic in topicsOf(branch)" :key="topic.title" class="branch__topic">
                  <div class="branch__topic-head">
                    <a class="branch__topic-name" :href="topicHref(branch, topic)" :aria-label="topicSpoken(sentenceCase(topic.title), topic)">{{ sentenceCase(topic.title) }}</a>
                    <span class="branch__topic-figures" aria-hidden="true">
                      <span v-if="topic.lessonCount > 0" class="branch__topic-count">{{ topic.lessonsCompleted }}/{{ topic.lessonCount }}</span>
                      <span v-if="topic.quiz" class="branch__topic-score">{{ scoreText(topic.quiz.latest) }}</span>
                    </span>
                    <!-- The button says whether the topic quiz was taken. -->
                    <AppButton
                      v-if="branch.questionerType"
                      variant="text"
                      class="branch__topic-quiz"
                      :aria-label="`${topicQuizLabel(branch, topic)}: ${sentenceCase(topic.title)}`"
                      :disabled="starting !== undefined"
                      @click="startType(topicStartId(branch, topic), branch.questionerType, [topic.title])"
                    >
                      {{ topicQuizLabel(branch, topic) }}
                    </AppButton>
                  </div>
                  <div class="branch__topic-foot">
                  <span v-if="(topic.lessons ?? []).length > 0" class="branch__bars">
                    <a
                      v-for="lesson in topic.lessons"
                      :key="lesson.id"
                      class="branch__bar"
                      :class="{ 'branch__bar--done': lesson.completed }"
                      :href="withTrack(`?lesson=${lesson.id}`, properties.trackId)"
                      :aria-label="`${lesson.title}: ${lesson.completed ? 'Completed' : 'Not completed'}`"
                    ><span class="branch__tip" aria-hidden="true">{{ lesson.title }} · {{ lesson.completed ? 'Completed' : 'Not completed' }}</span></a>
                  </span>
                  <!-- QUIZ-1134. The topic's state in an icon and a word. -->
                  <TopicStatus class="branch__topic-state" :state="topicState(topic)" />
                  </div>
                </li>
              </ul>
              <div class="branch__foot">
                <!-- QUIZ-1120. The next lesson, on the next-step card only. -->
                <a v-if="branch.id === nextStepId && branch.nextLesson" class="branch__next-lesson" :href="withTrack(`?lesson=${branch.nextLesson.id}`, properties.trackId)">
                  Next: {{ branch.nextLesson.title }} →
                </a>
                <!-- QUIZ-1119. The whole-branch quiz: one button that says whether it was taken, and its latest score once.
                     It wraps in reverse, so in a narrow card the score goes above the button. -->
                <div v-if="branch.questionerType" class="branch__branch-quiz flex flex-wrap-reverse items-center gap-3">
                  <AppButton
                    variant="secondary"
                    class="branch__branch-quiz-start"
                    :aria-label="`${branchQuizLabel(branch)}: ${branch.label}`"
                    :disabled="starting !== undefined"
                    @click="startType(branch.id, branch.questionerType, [])"
                  >
                    {{ branchQuizLabel(branch) }}
                  </AppButton>
                  <span v-if="branch.branchQuiz" class="branch__branch-quiz-score">Latest {{ scoreText(branch.branchQuiz.latest) }}</span>
                </div>
              </div>
            </div>
          </li>
      </ol>

      <!-- QUIZ-1395. Below what the player can do, and hidden from a new player,
           who would read a row of zeros. -->
      <section v-if="isStarted" class="track-progress" aria-labelledby="track-progress-heading">
        <h2 id="track-progress-heading" class="track-progress__title">Your progress</h2>
        <!-- QUIZ-122. The coverage sits with the score on purpose: a high number
             over two branches of nine is not mastery of the role. -->
        <!-- QUIZ-666. A paragraph, so a screen reader reads the number and its
             label as one statement. -->
        <p v-if="track.rating" class="track-score">
          <span class="track-score__number">{{ track.rating.score }}</span>
          <span class="track-score__of">/ 100 progress on the role</span>
          <span class="track-score__coverage">
            {{ track.rating.complete }} of {{ track.rating.rateable }} branches complete
          </span>
        </p>
        <!-- QUIZ-1123. The score above mixes the branch quizzes, so it says how. -->
        <details v-if="track.rating" class="track-score__formula">
          <summary>How this score is calculated</summary>
          <p>The progress you earned in each branch quiz, added up, as a share of the progress that completes every branch. Lessons do not change it.</p>
        </details>
        <!-- QUIZ-1123. The four role measures, each apart. -->
        <dl v-if="role" class="track-counts">
          <div class="track-count"><dt>Lessons</dt><dd>{{ role.lessons.done }}/{{ role.lessons.total }}</dd></div>
          <div class="track-count"><dt>Topics complete</dt><dd>{{ role.topics.done }}/{{ role.topics.total }}</dd></div>
          <div class="track-count"><dt>Quizzes taken</dt><dd>{{ role.quizzes.done }}/{{ role.quizzes.total }}</dd></div>
          <div class="track-count"><dt>Branches complete</dt><dd>{{ role.branches.done }}/{{ role.branches.total }}</dd></div>
        </dl>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { playerId } from '../../player-identity';
import { startQuiz } from '../../start-quiz';
import AppButton from '../../components/AppButton.vue';
import { useAuthSession } from '../../auth-session';
import { SITE_TITLE, pageTitle } from '../../page-title';
import { quizRegistry } from '../../quiz-registry/quiz-registry';
import {
  CHECKOUT_RETURNED,
  LOGIN_EXPIRED,
  LOGIN_NOT_STARTED,
  PAYMENT_DUE,
  SUBSCRIPTION_OFFER,
  checkoutUrl,
  isCheckoutReturn,
  withoutCheckout,
  portalUrl,
  type BillingStatus,
  ALREADY_SUBSCRIBED,
  ALREADY_SUBSCRIBED_MESSAGE,
} from '../../billing';
import absentValues from '../../absent.json';
import { withTrack } from '../../lesson-link';
import { countOf, useFreshOnReturn } from '../../learning';
import LearningDashboard from '../learning/LearningDashboard.vue';
import { roleCounts, scoreText, sentenceCase, topicSpoken, topicState, type ProgressTopic, type QuizSummary } from '../../progress';
import SubjectCover from '../../components/SubjectCover.vue';
import TopicStatus from '../../components/TopicStatus.vue';
import QuizStatus from '../../components/QuizStatus.vue';

const { absent } = absentValues;

const properties = defineProps<{
  hostAddress: string;
  trackId?: string;
}>();

const emit = defineEmits<{
  gameCreated: [sessionId: string, questionerType: string, notice?: string, topic?: string];
}>();

interface BranchRating {
  /**
  0 is a branch never started. 1 to 4 are Junior through Staff.
  */
  level: 0 | 1 | 2 | 3 | 4;
  label: string;
  /**
  The net MMR earned here, floored at zero. QUIZ-150.
  */
  progress: number;
  /**
  The progress that completes this branch. QUIZ-151.
  */
  threshold: number;
}

/**
QUIZ-1119. A topic with one entry a lesson, for one bar each.
*/
type Topic = ProgressTopic & { lessons?: { id: string; title: string; completed: boolean }[] };

interface TrackBranch {
  id: string;
  label: string;
  questionerType: string | null;
  dependsOn: string[];
  built: boolean;
  /**
  How many lessons teach this branch. QUIZ-540.
  */
  lessonCount: number;
  /**
  How many of them this player has completed. QUIZ-662.
  */
  lessonsCompleted: number;
  /**
  QUIZ-889. The topics in reading order, with the lessons of each.
  */
  topics?: Topic[];
  /**
  QUIZ-1118. The whole-branch quiz. Null when never taken.
  */
  branchQuiz?: QuizSummary | null;
  /**
  QUIZ-1120. The first lesson not yet completed. Null when all are.
  */
  nextLesson?: { id: string; title: string; topic: string | null } | null;
  /**
  Null on a branch with no bank: there is nothing to have reached.
  */
  rating: BranchRating | null;
  /**
  Null on a branch with no bank. QUIZ-150.
  */
  progress: { progress: number; complete: boolean } | null;
  /**
  QUIZ-953. The branch needs a subscription that this player does not have.
  */
  locked?: boolean;
}

interface TrackScore {
  /**
  Summed progress as a percentage of summed thresholds. QUIZ-152.
  */
  score: number;
  /**
  Branches finished. Completion is permanent. QUIZ-152.
  */
  complete: number;
  rateable: number;
}

interface Track {
  id: string;
  label: string;
  rating: TrackScore;
  branches: TrackBranch[];
  /**
  QUIZ-1125. The role test of this track. Null when never taken.
  */
  roleTest?: QuizSummary | null;
  billing?: BillingStatus;
}

const session = useAuthSession();

const track = ref<Track>();
const loading = ref(true);
const error = ref<string | null>(absent);
const isLoginExpired = ref(false);

const load = async () => {
  loading.value = true;
  error.value = absent;
  isLoginExpired.value = false;
  try {
    const id = properties.trackId ?? 'backend-developer';
    // The same localStorage GUID the lobby sends when it starts a sitting. It is
    // what makes the ratings this player's rather than nobody's. QUIZ-135: a
    // verified token overrides it, so an account's ratings follow it to a
    // second device.
    const token = await session.token();
    const encodedId = encodeURIComponent(id);
    const player = playerId();
    const trackUrl = `${properties.hostAddress}/api/track?track=${encodedId}&player_id=${player}`;
    const requestOptions = token ? [{ headers: { Authorization: `Bearer ${token}` } }] : [];
    const response = await fetch(trackUrl, ...requestOptions);
    if (!response.ok) {
      const serverError = `Server error: ${response.status}`;
      throw new Error(serverError);
    }
    track.value = await response.json();
    document.title = pageTitle(track.value!.label);
    // QUIZ-961. Without its token a subscriber sees every paid branch locked,
    // so the page says why. A new login starts from the Subscribe button, not
    // here: a login that Auth0 cannot refresh would loop on every load.
    // QUIZ-973. With billing off the page has no login to offer, so it says nothing.
    if (!token && session.isAuthenticated.value && track.value?.billing?.enabled) {
      error.value = LOGIN_EXPIRED;
      isLoginExpired.value = true;
    }
  } catch {
    error.value = 'Failed to load the track.';
  } finally {
    loading.value = false;
  }
};

onMounted(load);

// QUIZ-671. A track names itself in the tab, so two open tracks differ there,
// and every other screen gets the plain title back.
onUnmounted(() => {
  document.title = SITE_TITLE;
});

const role = computed(() => (track.value ? roleCounts(track.value.branches) : undefined));

/**
QUIZ-1395. How large the track is, and how to start. Every subject counts, also
one with no quiz yet.
*/
const subtitle = computed(() => {
  const branches = track.value?.branches ?? [];
  const lessonCount = branches.reduce((sum, branch) => sum + branch.lessonCount, 0);
  const subjects = countOf(branches.length, 'subject');
  return lessonCount > 0
    ? `${subjects} and ${countOf(lessonCount, 'short lesson')}. Read one, take a quiz on it, then come back for the next.`
    : `${subjects}. Take a quiz on one, then come back for the next.`;
});

/**
QUIZ-1187. A new player sees what the page is for, and not a row of zeros.
*/
const isStarted = computed(() => {
  const hasScore = (track.value?.rating.score ?? 0) > 0;
  const { lessons, quizzes } = role.value ?? {};
  return hasScore || Boolean(track.value?.roleTest) || Boolean(lessons?.done) || Boolean(quizzes?.done);
});

// The Back button can restore the page as it was before an activity.
useFreshOnReturn(() => load());

const labelFor = (id: string): string =>
  track.value?.branches.find(branch => branch.id === id)?.label ?? id;

const definitionFor = (branch: TrackBranch) =>
  quizRegistry.find(quiz => quiz.questionerType === branch.questionerType);

/**
What this branch's quiz measures, from the registry. Empty on an unbuilt branch.
*/
const measures = (branch: TrackBranch): string => definitionFor(branch)?.description ?? '';

const starting = ref<string>();
const DASHBOARD_QUIZ = 'dashboard';

/**
QUIZ-656. The first built branch, in the track's order, that is not complete.
Undefined until the player has a rung or a completed lesson anywhere, because
before that nothing is next. QUIZ-1141: a completed lesson starts the track too, so a reader who has
not quizzed yet sees the next lesson.
*/
const nextStepId = computed<string | undefined>(() => {
  const branches = track.value?.branches ?? [];
  const isUnstarted = branches.every(branch => (branch.rating?.level ?? 0) <= 0 && branch.lessonsCompleted === 0);
  if (isUnstarted) {return;}
  const nextBranch = branches.find(branch => branch.built && !branch.progress?.complete);
  return nextBranch?.id;
});


/**
QUIZ-540. The lessons area is the branch id with '_' for '-'.
*/
const areaOf = (branch: TrackBranch): string => branch.id.replaceAll('-', '_');

const topicsOf = (branch: TrackBranch): Topic[] => branch.topics ?? [];

const chapterHref = (branch: TrackBranch): string => withTrack(`?lessons=${areaOf(branch)}`, properties.trackId);

/**
QUIZ-1119. A topic name opens its own section of the chapter.
*/
const topicHref = (branch: TrackBranch, topic: Topic): string => `${chapterHref(branch)}#${encodeURIComponent(topic.title)}`;

/**
QUIZ-1119. "1/29 lessons · 1/6 topic quizzes", with no quiz count on a branch with no topics.
*/
const branchTotals = (branch: TrackBranch): string => {
  const lessons = branch.lessonCount ? `${branch.lessonsCompleted}/${branch.lessonCount} lessons` : 'Lessons coming soon';
  const topics = topicsOf(branch);
  if (topics.length === 0) {return lessons;}
  const takenTopics = topics.filter(topic => topic.taken === true);
  return `${lessons} · ${takenTopics.length}/${topics.length} topic quizzes`;
};


/**
The questioner behind the whole-role sitting, keyed by track id. QUIZ-132.
*/
const ROLE_TEST = properties.trackId ?? 'backend-developer';

/**
QUIZ-162. The whole-role test offers no picker and is sent no tags. It draws
across thirteen banks, and a tag from one of them would narrow it to that
branch while still reporting itself as a sitting across the role.
*/
const startRoleTest = () => startType(ROLE_TEST, ROLE_TEST, []);
const topicStartId = (branch: { id: string }, topic: ProgressTopic): string => `${branch.id}#${topic.title}`;
const topicQuizLabel = (branch: { id: string }, topic: ProgressTopic): string => {
  if (starting.value === topicStartId(branch, topic)) {return 'Starting…';}
  return topic.taken ? 'Retake quiz' : 'Take quiz';
};
const branchQuizLabel = (branch: { id: string; branchQuiz?: QuizSummary | null }): string => {
  if (starting.value === branch.id) {return 'Starting…';}
  return branch.branchQuiz ? 'Retake the whole-branch quiz' : 'Take the whole-branch quiz';
};

const redirecting = ref(false);

// QUIZ-952. Read once: Stripe sends the player back with ?checkout=success.
const isReturnFromCheckout = isCheckoutReturn(globalThis.location.search);
if (globalThis.location.search.includes('checkout=')) {
  globalThis.history.replaceState(globalThis.history.state, '', withoutCheckout(globalThis.location.href));
}

/**
Sends the player to Auth0. QUIZ-963, QUIZ-966: when the login does not start,
the browser stays here, so the button works again and the page says so.
*/
const startLogin = async () => {
  redirecting.value = true;
  try {
    await session.logIn();
  } catch {
    redirecting.value = false;
    error.value = LOGIN_NOT_STARTED;
  }
};

/**
Goes to a Stripe page, or says that it could not open.
*/
const goToStripe = async (sessionUrlFor: typeof checkoutUrl) => {
  error.value = absent;
  redirecting.value = true;
  const token = await session.token();
  // The page still shows a login, but Auth0 gave no token for it. Only a new
  // login can fix that, so the player is told and sent to one.
  if (!token) {
    error.value = LOGIN_EXPIRED;
    await startLogin();
    return;
  }
  const url = await sessionUrlFor(properties.hostAddress, token, track.value!.id);
  if (url === ALREADY_SUBSCRIBED) {
    redirecting.value = false;
    error.value = ALREADY_SUBSCRIBED_MESSAGE;
    return;
  }
  if (url) {
    globalThis.location.assign(url);
    return;
  }
  redirecting.value = false;
  error.value = 'The billing page did not open. Try again.';
};

/**
QUIZ-952. A player with no account logs in first, because a GUID cannot pay.
*/
const subscribe = async () => {
  if (!session.isAuthenticated.value) {
    error.value = absent;
    await startLogin();
    return;
  }
  await goToStripe(checkoutUrl);
};

const openPortal = () => goToStripe(portalUrl);

const startType = async (startingId: string, questionerType: string, tags: string[]) => {
  error.value = absent;
  starting.value = startingId;
  try {
    const token = await session.token();
    const started = await startQuiz(properties.hostAddress, questionerType, tags, token);
    // QUIZ-1400. A topic quiz names its topic, so the sitting can show it and repeat it.
    if (started.sessionId) {emit('gameCreated', started.sessionId, questionerType, started.notice, tags[0]);}
    else {error.value = started.error;}
  } finally {
    starting.value = undefined;
  }
};
</script>

<style scoped>
/* QUIZ-1395. The shell around the page already gives 16 px at each side, so 8 px
   more makes the 24 px of the design. */
.track-page {
  max-width: 1208px;
  min-height: 100vh;
  margin: 0 auto;
  padding: 0 8px 64px;
  background-color: var(--color-bg);
}

/* ── Header ── */
.track-header {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 8px 0 36px;
}

.track-title {
  font-family: var(--font-heading);
  font-size: var(--type-display);
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0 0 12px;
  line-height: 1.04;
  letter-spacing: -0.03em;
}

.track-subtitle {
  max-width: 60ch;
  font-family: var(--font-body);
  font-size: 1.1875rem;
  line-height: 1.5;
  color: var(--color-text-secondary);
  margin: 0;
}

.track-progress {
  margin-top: 56px;
}

.track-progress__title {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.25;
}

.track-score {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin: 12px 0 0;
  flex-wrap: wrap;
}

.track-score__number {
  font-family: var(--font-heading);
  font-size: var(--type-2xl);
  font-weight: 700;
  color: var(--color-accent);
  line-height: 1;
}

.track-score__of {
  font-family: var(--font-body);
  font-size: var(--type-sm);
  color: var(--color-text-secondary);
}

.track-score__coverage {
  font-family: var(--font-body);
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  margin-left: 8px;
}

.track-score__formula {
  font-family: var(--font-body);
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  margin-top: 4px;
}

.track-score__formula summary {
  cursor: pointer;
  color: var(--color-accent-hover);
  text-decoration: underline;
}

.track-counts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  margin: 12px 0 0;
  font-family: var(--font-body);
  font-size: var(--type-xs);
}

.track-count {
  display: flex;
  gap: 6px;
  color: var(--color-text-secondary);
}

.track-count dd {
  margin: 0;
  font-weight: 700;
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
}

.track-status {
  font-family: var(--font-body);
  color: var(--color-text-secondary);
}

.track-test__note {
  margin-top: 8px;
  font-family: var(--font-body);
  font-size: var(--type-sm);
  color: var(--color-text-secondary);
}

.track-billing {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 32px;
}

.track-billing__note {
  font-family: var(--font-body);
  font-size: var(--type-sm);
  color: var(--color-text-secondary);
}

.error-banner {
  margin-bottom: 20px;
}

/* QUIZ-655. Left-aligned, so an odd last card still reads as the end of the
   path rather than as a centred branch on its own. */
.track-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
}

/* ── Node ── */
/* QUIZ-888. One box a branch, and the box is the link to its lessons. */
/* Each card spans three rows of the list and shares them with the card beside
   it: the header, the topics and the button. So the divider under the header
   and the button line up across the row, whatever each card says. */
.branch,
.branch__main {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  grid-template-columns: minmax(0, 1fr);
  row-gap: 6px;
}

.branch__main {
  padding: 16px 20px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--corner-lg);
  box-shadow: var(--shadow-card);
  color: inherit;
  text-decoration: none;
}

.branch__top,
.branch__foot {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.branch__top {
  grid-row: 1;
}

.branch__cover {
  border-radius: var(--corner-md);
}

/* The totals sit on the divider, so they line up with it. */
.branch__top .branch__progress {
  margin-top: auto;
}

.branch__foot {
  grid-row: 3;
  align-self: end;
}

.branch__link {
  color: inherit;
  text-decoration: none;
}

.branch__link:hover {
  text-decoration: underline;
}

.branch__link:focus-visible,
.branch__topic-name:focus-visible,
.branch__next-lesson:focus-visible {
  outline: 2px solid var(--color-accent-hover);
  outline-offset: 2px;
}

/* A branch with no bank recedes by sitting flat on the page instead of on a
   raised card. Opacity did the same job by fading the text with it, which put
   both the label and the body copy under 4.5:1. */
.branch--unbuilt .branch__main {
  background-color: var(--color-bg);
  border-style: dashed;
  box-shadow: none;
}

.branch__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.branch__label {
  font-family: var(--font-heading);
  font-size: var(--type-base);
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.3;
}

.branch__chevron {
  font-size: var(--type-lg);
  line-height: 1;
  color: var(--color-text-secondary);
}

.branch__measures {
  font-family: var(--font-body);
  font-size: var(--type-xs);
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.4;
}

/* QUIZ-146. With the spine gone this is the only place an edge is stated, so
   it is sized to be read rather than skimmed past. */
.branch__after {
  font-family: var(--font-body);
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  margin: 0;
}

.chip {
  align-self: flex-start;
  display: inline-block;
  padding: 2px 8px;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--corner-sm);
  font-family: var(--font-body);
  /* QUIZ-668. 12 px, the floor for a state the player reads. */
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  white-space: nowrap;
}

/* QUIZ-152. The chip carries the word, so the colour is reinforcement and not
   the message. */
.chip--complete {
  border-color: var(--color-accent);
  color: var(--color-accent);
  font-weight: 600;
}

/* QUIZ-656, QUIZ-888. The hover step, so it reads apart from plain text. */
.branch__next {
  font-family: var(--font-body);
  font-size: var(--type-xs);
  font-weight: 600;
  color: var(--color-accent-hover);
}

/* QUIZ-888. The one card with the accent edge is the next step. */
.branch--next .branch__main,
.branch--complete .branch__main {
  border-color: var(--color-accent);
}

.branch--next .branch__main {
  border-width: 2px;
  /* The thicker edge would push the content in by a pixel. */
  padding: 15px 19px;
}

.branch__progress,
.branch__branch-quiz {
  font-family: var(--font-body);
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  margin: 0;
}

/* QUIZ-1119. One row a topic: a name line over one bar a lesson. */
.branch__topics {
  grid-row: 2;
  list-style: none;
  margin: 4px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.branch__topic {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px 0;
  border-top: 1px solid var(--color-border);
}

.branch__topic-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

/* The name takes the free width, so the figures and the button line up in every row. */
.branch__topic-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--font-body);
  font-size: var(--type-sm);
  color: var(--color-text-primary);
  text-decoration: none;
}

.branch__topic-name:hover {
  text-decoration: underline;
}

.branch__topic-figures {
  flex: none;
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-body);
  font-size: var(--type-xs);
  font-variant-numeric: tabular-nums;
}

.branch__topic-count {
  font-weight: 600;
}

.branch__topic-quiz {
  min-width: 6em;
  text-align: right;
}

.branch__topic-foot {
  display: flex;
  align-items: center;
  gap: 10px;
}

.branch__topic-state {
  flex: none;
  min-width: 6.5em;
  justify-content: flex-end;
  font-size: var(--type-xs);
}

/* QUIZ-1119. The tooltips hang from the row, not from one bar, so each spans
   the row and wraps inside the card. */
.branch__bars {
  position: relative;
  flex: 1;
  display: flex;
  gap: 3px;
}

/* QUIZ-1119. One bar a lesson. Each is a link to its lesson, and its tooltip
   names it on hover and on keyboard focus. */
/* The bar draws 8 px, and its padding makes a 24 px target (WCAG 2.5.8). */
.branch__bar {
  flex: 1;
  height: 24px;
  padding: 8px 0;
  background-clip: content-box;
  border-radius: 2px;
  background-color: var(--color-border);
}

.branch__bar--done {
  background-color: var(--color-accent);
}

.branch__bar:focus-visible {
  outline: 2px solid var(--color-accent-hover);
  outline-offset: 2px;
}

.branch__tip {
  display: none;
  position: absolute;
  left: 0;
  right: 0;
  top: 26px;
  z-index: 2;
  padding: 6px 10px;
  border-radius: var(--corner-sm);
  background-color: var(--color-text-primary);
  color: var(--color-surface);
  font-family: var(--font-body);
  font-size: var(--type-xs);
  white-space: normal;
}

.branch__bar:hover .branch__tip,
.branch__bar:focus-visible .branch__tip {
  display: block;
}

.branch__next-lesson {
  font-family: var(--font-body);
  font-size: var(--type-sm);
  font-weight: 600;
  color: var(--color-accent-hover);
  margin-bottom: 6px;
}

@media (min-width: 768px) {
  .track-header {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }

  .track-test {
    flex: none;
    max-width: 50%;
  }
}

@media (min-width: 1280px) {
  .track-page {
    padding-inline: 24px;
  }
}

@media (max-width: 640px) {
  .track-list {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
