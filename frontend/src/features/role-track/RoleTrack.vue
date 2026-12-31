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

    <!-- A quiz or a billing page that would not open. The buttons that open one are
         far apart, so the page scrolls to the banner. -->
    <div v-if="error && !loading && track" ref="banner" class="error-banner track-error" role="alert">
      <span>{{ error }}</span>
      <button type="button" class="error-dismiss" @click="error = null">Dismiss</button>
    </div>

    <FeaturedSubject
      v-if="!loading && featured"
      :branch="featured"
      :track-id="properties.trackId"
      :is-next-step="featured.id === nextStepId"
      :parents="featured.dependsOn.map(labelFor)"
      :starting="starting"
      @start-quiz="startType(featured.id, featured.questionerType!, [])"
    />

    <!-- QUIZ-1187. What to do next, above the branches. -->
    <LearningDashboard
      v-if="!loading && track"
      class="mb-8"
      :host-address="properties.hostAddress"
      :track-id="track.id"
      :starting="starting !== undefined"
      :named-lesson-id="featured?.nextLesson?.id"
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
      <!-- QUIZ-1397. Each shelf says what its subjects are for. The track is still
           a graph, and the panel above states the real edges (QUIZ-146). -->
      <section v-for="shelf in shelves" :key="shelf.title" class="shelf">
        <h2 class="shelf__title">{{ shelf.title }}</h2>
        <ul class="shelf__subjects">
          <SubjectCard
            v-for="branch in shelf.branches"
            :key="branch.id"
            :branch="branch"
            :is-next-step="branch.id === nextStepId"
            :is-open="branch.id === openId"
            @open="openSubject(branch.id)"
          />
        </ul>
      </section>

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
            {{ track.rating.complete }} of {{ track.rating.rateable }} subjects complete
          </span>
        </p>
        <!-- QUIZ-1123. The score above mixes the branch quizzes, so it says how. -->
        <details v-if="track.rating" class="track-score__formula">
          <summary>How this score is calculated</summary>
          <p>The progress you earned in each subject quiz, added up, as a share of the progress that completes every subject. Lessons do not change it.</p>
        </details>
        <!-- QUIZ-1123. The four role measures, each apart. -->
        <dl v-if="role" class="track-counts">
          <div class="track-count"><dt>Lessons</dt><dd>{{ role.lessons.done }}/{{ role.lessons.total }}</dd></div>
          <div class="track-count"><dt>Topics complete</dt><dd>{{ role.topics.done }}/{{ role.topics.total }}</dd></div>
          <div class="track-count"><dt>Quizzes taken</dt><dd>{{ role.quizzes.done }}/{{ role.quizzes.total }}</dd></div>
          <div class="track-count"><dt>Subjects complete</dt><dd>{{ role.branches.done }}/{{ role.branches.total }}</dd></div>
        </dl>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { playerId } from '../../player-identity';
import { startQuiz } from '../../start-quiz';
import AppButton from '../../components/AppButton.vue';
import { useAuthSession } from '../../auth-session';
import { SITE_TITLE, pageTitle } from '../../page-title';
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
import { countOf, useFreshOnReturn } from '../../learning';
import LearningDashboard from '../learning/LearningDashboard.vue';
import { roleCounts, type QuizSummary } from '../../progress';
import QuizStatus from '../../components/QuizStatus.vue';
import FeaturedSubject from './FeaturedSubject.vue';
import SubjectCard from './SubjectCard.vue';
import { shelvesOf } from './shelves';
import type { TrackBranch } from './track-branch';

const { absent } = absentValues;

const properties = defineProps<{
  hostAddress: string;
  trackId?: string;
}>();

const emit = defineEmits<{
  gameCreated: [sessionId: string, questionerType: string, notice?: string, topic?: string];
}>();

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

const banner = ref<HTMLElement>();
watch(error, async message => {
  await nextTick();
  // "nearest" moves nothing when the player already sees it.
  if (message) {banner.value?.scrollIntoView?.({ block: 'nearest' });}
});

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

const starting = ref<string>();
const DASHBOARD_QUIZ = 'dashboard';

/**
QUIZ-656. The first built branch, in the track's order, that is not complete.
Undefined until the player has a rung or a completed lesson anywhere, because
before that nothing is next. QUIZ-1141: a completed lesson starts the track too,
so a reader who has not quizzed yet sees the next lesson.
*/
const nextStepId = computed<string | undefined>(() => {
  const branches = track.value?.branches ?? [];
  const isUnstarted = branches.every(branch => (branch.rating?.level ?? 0) <= 0 && branch.lessonsCompleted === 0);
  if (isUnstarted) {return;}
  const nextBranch = branches.find(branch => branch.built && !branch.progress?.complete);
  return nextBranch?.id;
});

/**
QUIZ-1398. The subject that the player opened from its card, if any.
*/
const openId = ref<string>();

/**
QUIZ-1396. The subject that the panel shows: the open one, then the next step. A
new player, and one who finished every subject, has no next step, so they see the
first one with a quiz.
*/
const featured = computed(() => {
  const branches = track.value?.branches ?? [];
  const withId = (id?: string) => branches.find(branch => branch.id === id);
  return withId(openId.value) ?? withId(nextStepId.value) ?? branches.find(branch => branch.built);
});

/**
QUIZ-1398. Shows a subject in the panel, and takes the player there. jsdom has no
scrollIntoView.
*/
const openSubject = async (id: string) => {
  openId.value = id;
  await nextTick();
  document.querySelector('#featured')?.scrollIntoView?.();
  document.querySelector<HTMLElement>('#featured-heading')?.focus({ preventScroll: true });
};

const shelves = computed(() => (track.value ? shelvesOf(track.value.id, track.value.branches) : []));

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
/* QUIZ-1395. 1208 px less the 24 px that the shell gives at each side. */
.track-page {
  max-width: 1160px;
  min-height: 100vh;
  margin: 0 auto;
  padding-bottom: 64px;
  background-color: var(--color-bg);
}

/* The sticky header does not cover it. */
.track-error {
  scroll-margin-top: 192px;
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

/* ── Shelves ── */
.shelf + .shelf {
  margin-top: 56px;
}

.shelf__title,
.track-progress__title {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.25;
}

.shelf__subjects {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px 24px;
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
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
    text-align: right;
  }

  .shelf__subjects {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>
