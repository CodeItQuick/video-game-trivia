<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, provide, reactive, ref, watch } from 'vue';
import { gradeClass } from '../../components/grade-class';
import AppButton from '../../components/AppButton.vue';
import GraphicView from './graphics/GraphicView.vue';
import LessonGame from './LessonGame.vue';
import GapGuesser from './GapGuesser.vue';
import DetectiveCase from './DetectiveCase.vue';
import ShipItGame from './ShipItGame.vue';
import TruthCheckView from './TruthCheckView.vue';
import BossFight from './BossFight.vue';
import NotCoveredNote from './NotCoveredNote.vue';
import EvidenceBadges from './EvidenceBadges.vue';
import BeliefFight from './boss/BeliefFight.vue';
import BeliefStrip from './play/BeliefStrip.vue';
import BetScreen from './play/BetScreen.vue';
import DecideScreen from './play/DecideScreen.vue';
import PlayScreen from './play/PlayScreen.vue';
import { rememberBet, rememberedBet } from './play/lesson-bet';
import { LESSON_NAVIGATION } from './play/lesson-navigation';
import { PLAY_STEPS } from './play/play-steps';
import { lessonSteps, rememberStep } from './lesson-steps';
import type { LessonView, PlayedLessonView } from './lesson-types';
import { lessonLinkFromLocation, withTrack } from '../../lesson-link';
import { DEFAULT_TRACK } from '../../track-link';
import { SITE_TITLE, pageTitle } from '../../page-title';
import { playerId } from '../../player-identity';
import { dateText } from '../../progress';
import { useAuthSession } from '../../auth-session';
import { LOGIN_EXPIRED, LOGIN_NOT_STARTED, SUBSCRIPTION_REQUIRED } from '../../billing';
import absentValues from '../../absent.json';

const { absent } = absentValues;

const { hostAddress, lessonId, step: initialStep = 1, track } = defineProps<{
  hostAddress: string;
  lessonId: string;
  step?: number;
  track?: string;
}>();

const lesson = ref<LessonView>();
const loading = ref(true);
const notFound = ref(false);
// QUIZ-953. The lesson belongs to a branch that needs a subscription.
const locked = ref(false);
const error = ref<string>();

const session = useAuthSession();
const isLoginExpired = ref(false);
const isLoggingIn = ref(false);
const loginError = ref<string>();

/**
QUIZ-963. A login that does not start turns the button back on and says so.
*/
const logInAgain = async () => {
  isLoggingIn.value = true;
  loginError.value = undefined;
  try {
    await session.logIn();
  } catch {
    isLoggingIn.value = false;
    loginError.value = LOGIN_NOT_STARTED;
  }
};

const load = async () => {
  loading.value = true;
  error.value = undefined;
  notFound.value = false;
  locked.value = false;
  try {
    const encodedLessonId = encodeURIComponent(lessonId);
    // QUIZ-1133. Named, so the lesson says when this player completed it.
    const lessonUrl = withTrack(`${hostAddress}/api/lessons/${encodedLessonId}?player_id=${playerId()}`, track);
    // QUIZ-953. The token opens a paid lesson for a subscriber.
    const token = await session.token();
    const authorization = token ? [{ headers: { Authorization: `Bearer ${token}` } }] : [];
    const response = await fetch(lessonUrl, ...authorization);
    if (response.status === 404) {
      notFound.value = true;
      return;
    }
    if (response.status === 402) {
      locked.value = true;
      // QUIZ-961. A subscriber whose login expired is not asked to pay again.
      isLoginExpired.value = !token && session.isAuthenticated.value;
      return;
    }
    if (!response.ok) {
      const message = `Server error: ${response.status}`;
      throw new Error(message);
    }
    lesson.value = await response.json();
    openAtSavedStep();
    void loadSeeLessonTitle();
    const isLastStep = stepIndex.value === steps.value.length - 1;
    void recordProgress(isLastStep);
  } catch {
    error.value = 'The lesson did not load. Check your connection, then try again.';
  } finally {
    loading.value = false;
  }
};

/**
QUIZ-658, QUIZ-660. Any step page starts the lesson for this player, and the
last one completes it. A failed write is not worth a banner: the lesson
itself still works, and the list only shows one card unmarked.
*/
const recordProgress = async (isCompleted: boolean) => {
  try {
    const token = await session.token();
    const encodedLessonId = encodeURIComponent(lessonId);
    const player = playerId();
    const progressUrl = `${hostAddress}/api/lessons/${encodedLessonId}/progress?player_id=${player}`;
    const hasToken = Boolean(token);
    const progressRequest: RequestInit = {
      method: 'POST',
      // QUIZ-674. The write outlives a click that leaves the page.
      keepalive: true,
      headers: { 'Content-Type': 'application/json', ...(hasToken && { Authorization: `Bearer ${token}` }) },
      // QUIZ-1186. The step, so the lesson continues there on any device.
      body: JSON.stringify({ completed: isCompleted, step: stepIndex.value + 1 }),
    };
    await fetch(progressUrl, progressRequest);
  } catch {
    // Nothing to tell the reader. See above.
  }
};

onMounted(load);

/**
QUIZ-691. The lesson that the boss fight's note points to, by title. The
lesson API sends only its id, and the list of the area holds the titles.
Without the title the link says "Read that lesson", so a failed read is
not worth a banner.
*/
const seeLessonTitle = ref<string>();
const loadSeeLessonTitle = async () => {
  const seeLessonId = lesson.value?.bossFight?.seeLessonId;
  const isNextLesson = seeLessonId === lesson.value?.nextLesson?.id;
  if (!seeLessonId || isNextLesson) {return;}
  try {
    const encodedArea = encodeURIComponent(lesson.value!.area);
    const listingUrl = withTrack(`${hostAddress}/api/lessons?area=${encodedArea}`, track);
    const response = await fetch(listingUrl);
    if (!response.ok) {return;}
    const listing: { lessons: { id: string; title: string }[] } = await response.json();
    seeLessonTitle.value = listing.lessons.find(candidate => candidate.id === seeLessonId)?.title;
  } catch {
    // The link keeps its plain text.
  }
};
// The next-lesson button on the last step already opens that lesson.
const showSeeLesson = computed(() => {
  const seeLessonId = lesson.value?.bossFight?.seeLessonId;
  if (!seeLessonId) {return false;}
  const isNextLesson = seeLessonId === lesson.value?.nextLesson?.id;
  return !isNextLesson;
});

const seeLessonHref = computed(() => (showSeeLesson.value ? withTrack(`?lesson=${lesson.value?.bossFight?.seeLessonId}`, lesson.value?.trackId) : ''));

// QUIZ-687. The count is of the quiz questions that cite the lesson's claims, not the length of the lesson.
const questionLabel = computed(() =>
  lesson.value?.questionCount === 1 ? 'Backs 1 quiz question' : `Backs ${lesson.value?.questionCount} quiz questions`
);
// A step with no claim is the conclusion the graded steps lead to. QUIZ-597.
const gradedSteps = computed(() => {
  const graded = lesson.value?.apply?.filter(step => step.claimId);
  return graded ?? [];
});
const takeaways = computed(() => {
  const conclusions = lesson.value?.apply?.filter(step => !step.claimId);
  return conclusions ?? [];
});
// QUIZ-728. The gap guesser keeps its answer for the finding page of the same claim, and that page shows the guess.
const findingClaimIds = computed(() => {
  const claimIds = lesson.value?.findings?.map(finding => finding.claimId);
  return claimIds ?? [];
});
const guesses = reactive<Record<string, number>>({});
const gapRoundFor = (claimId: string) => lesson.value?.gapGuesser?.rounds.find(round => round.claimId === claimId);
const guessLine = (claimId: string) => {
  const round = gapRoundFor(claimId)!;
  const guess = guesses[claimId];
  return guess === undefined ? round.reveal : `You guessed ${guess}${round.unit}. ${round.reveal}`;
};
// QUIZ-729. A table row that names a claim carries the badge of the finding on that claim.
const rowBadges = computed(() => {
  const graphic = lesson.value?.show?.graphic;
  const claimIds = graphic?.kind === 'table' ? graphic.claimIds : undefined;
  if (!claimIds) {return;}
  const badges = claimIds.map(claimId => {
    const label = lesson.value?.findings?.find(finding => finding.claimId === claimId)?.badge;
    const grade = lesson.value?.claims.find(claim => claim.claimId === claimId)?.grade;
    return label && grade ? { label, grade } : absent;
  });
  return badges;
});
const backHref = computed(() => (lesson.value?.trackId ? `?track=${lesson.value.trackId}` : '/'));

// QUIZ-603, QUIZ-620. A lesson shows one step at a time. A step out of range shows the first.
const steps = computed(() => {
  if (!lesson.value) {return [];}
  const lessonStepList = lessonSteps(lesson.value);
  return lessonStepList;
});
const currentStep = ref(initialStep);
const stepIndex = computed(() => (currentStep.value <= steps.value.length ? currentStep.value - 1 : 0));
const stepKey = computed(() => steps.value[stepIndex.value]?.key);
const isVisible = (key: string) => stepKey.value === key;
// QUIZ-673. A step mounts when first shown and then only hides, so a game keeps its state across Back and Next.
const seenKeys = new Set<string>();
const seen = reactive(seenKeys);
watch(stepKey, key => {
  if (!key) {return;}
  seen.add(key);
}, { immediate: true });
watch(stepKey, key => {
  if (!key) {return;}
  const stepNumber = stepIndex.value + 1;
  rememberStep(lessonId, stepNumber);
});
const mounted = (key: string) => seen.has(key);
const GAME_STEPS = new Set(['game', 'gapGuesser', 'detective', 'shipIt']);
const onGameStep = computed(() => {
  const key = stepKey.value ?? '';
  const isGameStep = GAME_STEPS.has(key);
  return isGameStep;
});
// QUIZ-1428. The boss and the questions of its fight, for a lesson that has both.
const beliefFight = computed(() => {
  const { boss, questions } = lesson.value ?? {};
  return boss && questions?.length ? { boss, questions } : undefined;
});
// QUIZ-1407. Such a step fills a panel with a head of its own in place of the page.
const onPlayStep = computed(() => {
  const key = stepKey.value ?? '';
  const isPlayStep = PLAY_STEPS.has(key) || (key === 'close' && Boolean(beliefFight.value));
  return isPlayStep;
});
// QUIZ-1408. The lesson once more, for the screens that need its toy and its call to make.
const playedLesson = computed(() => {
  const { bet: belief, play, decide } = lesson.value ?? {};
  if (!belief || !play || !decide || !lesson.value) {return;}
  const played: PlayedLessonView = { ...lesson.value, bet: belief, play, decide };
  return played;
});
const showsStrip = computed(() => Boolean(lesson.value?.bet) && !onPlayStep.value && stepKey.value !== 'sources');
// QUIZ-672. Undefined on a step with no game. While its game is not finished, the game holds the filled button.
const finishedByStep = reactive<Record<string, boolean>>({});
const gameFinished = computed(() => {
  if (!stepKey.value) {return;}
  const isFinished = finishedByStep[stepKey.value];
  return isFinished;
});
// QUIZ-674. The boss fight is the last game, so a learner who finishes it has completed the lesson.
watch(() => finishedByStep.close, isDone => {
  if (!isDone) {return;}
  void recordProgress(true);
});
const stepHref = (index: number) => withTrack(`?lesson=${encodeURIComponent(lessonId)}&step=${index + 1}`, lesson.value?.trackId);

/**
QUIZ-1186. A link that names no step opens a started lesson where the player
left it. The address then names that step, so Back returns to it.
*/
const openAtSavedStep = () => {
  const savedStep = lesson.value?.step;
  const isStepNamed = new URLSearchParams(globalThis.location.search).has('step');
  if (isStepNamed || !savedStep || savedStep > steps.value.length) {return;}
  currentStep.value = savedStep;
  globalThis.history.replaceState(globalThis.history.state, '', stepHref(savedStep - 1));
};

// QUIZ-673. A step change is a history entry, not a page load. A modified click still opens a new tab.
const pageTop = ref<HTMLElement>();
const showStep = async (step: number) => {
  currentStep.value = step;
  await nextTick();
  // Focus also scrolls the heading into view, as a page load would.
  pageTop.value?.focus();
  // On a panel the focus goes to hidden text, which can lie under the sticky header.
  if (onPlayStep.value) {document.documentElement.scrollTop = 0;}
};
const openStep = (index: number) => {
  const href = stepHref(index);
  globalThis.history.pushState(absent, '', href);
  const stepNumber = index + 1;
  void showStep(stepNumber);
  const isLastStep = stepIndex.value === steps.value.length - 1;
  void recordProgress(isLastStep);
};
const goToStep = (event: MouseEvent, index: number) => {
  const isPrimaryButton = event.button === 0;
  const isModifiedClick = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  if (!isPrimaryButton || isModifiedClick) {return;}
  event.preventDefault();
  openStep(index);
};
provide(LESSON_NAVIGATION, { stepHref, goToStep });
const openNextStep = () => {
  openStep(stepIndex.value + 1);
};
const openPreviousStep = () => {
  openStep(stepIndex.value - 1);
};
// QUIZ-1407. Read back from the browser, so the strip shows only a bet that a reload keeps too.
const bet = ref(rememberedBet(lessonId));
const lockBet = (index: number) => {
  rememberBet(lessonId, index);
  bet.value = rememberedBet(lessonId);
  openNextStep();
};
const onPopState = () => {
  const link = lessonLinkFromLocation(globalThis.location.search);
  const isThisLesson = link.kind === 'lesson' && link.id === lessonId;
  if (!isThisLesson) {return;}
  void showStep(link.step);
  void recordProgress(stepIndex.value === steps.value.length - 1);
};
onMounted(() => {
  globalThis.addEventListener('popstate', onPopState);
});
onUnmounted(() => {
  globalThis.removeEventListener('popstate', onPopState);
});

// QUIZ-705. The tab names the step and the lesson, so a screen reader hears where a step change went.
watch([lesson, stepIndex], () => {
  if (!lesson.value) {return;}
  const stepNumber = stepIndex.value + 1;
  const stepCounter = `Step ${stepNumber} of ${steps.value.length}`;
  document.title = pageTitle(stepCounter, lesson.value.title);
});
onUnmounted(() => {
  document.title = SITE_TITLE;
});
</script>

<template>
  <article class="lesson-page mx-auto" :class="onPlayStep ? 'lesson-page--play max-w-302' : 'max-w-3xl'">
    <!-- QUIZ-709. Bars in the places of the lines that replace them, so the page does not jump. -->
    <div v-if="loading" class="lesson-loading motion-safe:animate-pulse" role="status">
      <span class="sr-only">Loading the lesson…</span>
      <div class="h-5 w-24 rounded bg-border mb-2" />
      <div class="h-6 w-2/3 rounded bg-border" />
      <div class="h-5 w-28 rounded bg-border mt-1 mb-2" />
      <div class="h-9 w-1/2 rounded bg-border mb-4" />
      <div class="space-y-2">
        <div class="h-5 rounded bg-border" />
        <div class="h-5 rounded bg-border" />
        <div class="h-5 rounded bg-border" />
        <div class="h-5 w-3/4 rounded bg-border" />
      </div>
    </div>

    <!-- QUIZ-709. The frame of the game panels. -->
    <section v-else-if="notFound" id="lesson-not-found" class="rounded border border-border-control bg-surface p-4">
      <h1 class="font-heading text-(length:--type-xl) leading-snug font-bold mb-4">Lesson not found</h1>
      <!-- QUIZ-677. An unknown id names no branch, so the way out is the track the app opens on. -->
      <a :href="`?track=${DEFAULT_TRACK.id}`" class="text-accent underline lesson-not-found-track">Go to the {{ DEFAULT_TRACK.label }} track</a>
    </section>

    <section v-else-if="locked" id="lesson-locked" class="rounded border border-border-control bg-surface p-4">
      <template v-if="isLoginExpired">
        <h1 class="font-heading text-(length:--type-xl) leading-snug font-bold mb-4">Log in again</h1>
        <p class="mb-4">{{ LOGIN_EXPIRED }}</p>
        <p v-if="loginError" class="mb-4" role="alert">{{ loginError }}</p>
        <AppButton id="lesson-log-in" :disabled="isLoggingIn" @click="logInAgain">
          {{ isLoggingIn ? 'Opening…' : 'Log in again' }}
        </AppButton>
      </template>
      <template v-else>
        <h1 class="font-heading text-(length:--type-xl) leading-snug font-bold mb-4">Subscribers only</h1>
        <p class="mb-4">{{ SUBSCRIPTION_REQUIRED }}</p>
        <a :href="`?track=${DEFAULT_TRACK.id}`" class="text-accent underline">Subscribe on the {{ DEFAULT_TRACK.label }} track</a>
      </template>
    </section>

    <div v-else-if="!lesson" class="error-banner" role="alert">
      <span>{{ error }}</span>
      <button type="button" class="error-dismiss" @click="load">Try again</button>
    </div>

    <template v-else>
      <!-- QUIZ-677. Every step has a way out to the list of its branch. -->
      <a v-if="!onPlayStep" :href="withTrack(`?lessons=${lesson.area}`, lesson.trackId)" class="lesson-list-link inline-block text-(length:--type-sm) text-accent underline mb-2">All lessons</a>
      <!-- QUIZ-682. The step heading is the main heading. The lesson title and the
           counter sit above it, small, and the counter is not styled as a content label. -->
      <p v-if="!onPlayStep" class="lesson-title font-semibold">{{ lesson.title }}</p>
      <p ref="pageTop" tabindex="-1" class="lesson-step-count" :class="onPlayStep ? 'sr-only' : 'text-(length:--type-sm) text-text-secondary tabular-nums mb-2 focus:outline-none'">
        Step {{ stepIndex + 1 }} of {{ steps.length }}
      </p>
      <BetScreen v-if="lesson.bet && mounted('bet')" v-show="isVisible('bet')" :lesson="lesson" :bet="lesson.bet" :kept="bet" @locked="lockBet" />
      <PlayScreen v-if="playedLesson && mounted('play')" v-show="isVisible('play')" :lesson="playedLesson" :bet="bet" @next="openNextStep" />
      <DecideScreen v-if="playedLesson && mounted('decide')" v-show="isVisible('decide')" :lesson="playedLesson" :bet="bet" @next="openNextStep" />

      <BeliefFight
        v-if="beliefFight && mounted('close')"
        v-show="isVisible('close')"
        :lesson="lesson"
        :boss="beliefFight.boss"
        :questions="beliefFight.questions"
        :is-shown="isVisible('close')"
        @back="openPreviousStep"
        @leave="openNextStep"
        @finished="finishedByStep.close = true"
      >
        <NotCoveredNote v-if="lesson.bossFight" :text="lesson.bossFight.notCovered" :href="seeLessonHref" :title="seeLessonTitle" is-on-cover @follow="recordProgress(true)" />
      </BeliefFight>

      <!-- QUIZ-1133. A second read is safe, and the page says so on its first step. -->
      <p v-if="lesson.completedAt && stepIndex === 0" class="lesson-completed-note text-(length:--type-sm) text-text-secondary" :class="onPlayStep ? 'lesson-completed-note--under mt-4' : 'mb-2'">
        You completed this lesson on {{ dateText(lesson.completedAt) }}. Reading it again does not change your progress.
      </p>
      <BeliefStrip v-if="showsStrip && lesson.bet" :belief="lesson.bet.belief" :bet="bet" class="my-4" />
      <!-- A game draws its own heading, so a game step has none here. QUIZ-694: the heading font, which loads at 700. -->
      <h1 v-if="!onGameStep && !onPlayStep" class="lesson-step-heading font-heading text-(length:--type-xl) leading-snug font-bold mb-4">{{ steps[stepIndex]?.title }}</h1>

      <section v-if="mounted('idea')" v-show="isVisible('idea')" class="lesson-idea mb-6">
        <p>{{ lesson.idea }}</p>
        <!-- QUIZ-727. The ship-it scenario opens the lesson, and the ship-it page answers it. -->
        <ShipItGame v-if="lesson.shipIt?.hook" :ship-it="lesson.shipIt" part="scenario" class="mt-6" />
      </section>

      <LessonGame v-if="lesson.game && mounted('game')" v-show="isVisible('game')" :game="lesson.game" @finished="finishedByStep.game = $event" />

      <section v-if="lesson.show && mounted('show')" v-show="isVisible('show')" class="lesson-show mb-6">
        <p v-if="lesson.show.illustrative" class="text-(length:--type-sm) font-semibold uppercase tracking-wide">Example</p>
        <GraphicView :graphic="lesson.show.graphic" :alt="lesson.show.alt" :row-badges="rowBadges" @finished="finishedByStep.show = $event" />
      </section>

      <GapGuesser
        v-if="lesson.gapGuesser && mounted('gapGuesser')"
        v-show="isVisible('gapGuesser')"
        :guesser="lesson.gapGuesser"
        :deferred-claim-ids="findingClaimIds"
        @finished="finishedByStep.gapGuesser = $event"
        @guessed="(claimId, value) => (guesses[claimId] = value)"
      />

      <!-- QUIZ-726, QUIZ-730. One page for each finding: its paragraph, an aside, the myth it answers, its check, then its badge. -->
      <template v-for="(finding, index) in lesson.findings" :key="finding.claimId">
        <section v-if="mounted(`findings:${index}`)" v-show="isVisible(`findings:${index}`)" class="lesson-finding mb-6 space-y-4">
          <p class="finding-text">{{ finding.text }}</p>
          <p v-if="gapRoundFor(finding.claimId)" class="finding-guess font-semibold border-l-4 border-accent pl-4">{{ guessLine(finding.claimId) }}</p>
          <aside v-if="finding.aside" class="finding-aside rounded bg-surface border border-border p-4 text-(length:--type-sm)">
            <h2 class="font-semibold mb-1">{{ finding.aside.heading }}</h2>
            <p>{{ finding.aside.text }}</p>
          </aside>
          <div v-if="finding.withMyth && lesson.myth" class="finding-myth rounded border-2 border-border-control p-4">
            <h2 class="font-semibold mb-2">{{ lesson.myth.heading }}</h2>
            <p>{{ lesson.myth.text }}</p>
          </div>
          <TruthCheckView :checks="[finding.check]" @finished="finishedByStep[`findings:${index}`] = $event" />
          <EvidenceBadges :badges="[{ claimId: finding.claimId, label: finding.badge }]" :claims="lesson.claims" />
        </section>
      </template>

      <DetectiveCase v-if="lesson.detective && mounted('detective')" v-show="isVisible('detective')" :detective="lesson.detective" @finished="finishedByStep.detective = $event" />

      <section v-if="lesson.myth && mounted('myth')" v-show="isVisible('myth')" class="lesson-myth mb-6">
        <p>{{ lesson.myth.text }}</p>
      </section>

      <section v-if="mounted('apply')" v-show="isVisible('apply')" class="lesson-apply mb-6">
        <p class="mb-3">{{ lesson.applyIntro }}</p>
        <ul class="space-y-3 list-disc pl-5">
          <li v-for="graded in gradedSteps" :key="graded.text" :class="{ 'list-none -ml-5': graded.headline }">
            <details v-if="graded.headline">
              <summary class="font-semibold cursor-pointer">{{ graded.headline }}</summary>
              <p class="step-text mt-1 text-(length:--type-sm)">{{ graded.text }}</p>
            </details>
            <template v-else>{{ graded.text }}</template>
          </li>
        </ul>
        <div v-if="takeaways.length > 0" class="lesson-takeaway mt-4 rounded border-2 border-accent p-4">
          <h3 class="font-semibold mb-2">So what do you do?</h3>
          <p v-for="takeaway in takeaways" :key="takeaway.text" class="mb-2">{{ takeaway.text }}</p>
          <p class="text-(length:--type-sm) italic">Our conclusion from the findings above. No study tested it directly.</p>
        </div>
      </section>

      <ShipItGame v-if="lesson.shipIt && mounted('shipIt')" v-show="isVisible('shipIt')" :ship-it="lesson.shipIt" :part="lesson.shipIt.hook ? 'payoff' : undefined" @finished="finishedByStep.shipIt = $event" />

      <section v-if="!beliefFight && mounted('close')" v-show="isVisible('close')" class="lesson-close mb-6">
        <BossFight v-if="lesson.questions?.length" :questions="lesson.questions" :belief="lesson.decide?.walkedIn" @finished="finishedByStep.close = $event" />
        <NotCoveredNote v-if="lesson.bossFight" :text="lesson.bossFight.notCovered" :href="seeLessonHref" :title="seeLessonTitle" @follow="recordProgress(true)" />
        <p v-else-if="lesson.close">{{ lesson.close }}</p>
      </section>

      <div v-if="mounted('sources')" v-show="isVisible('sources')">
      <!-- QUIZ-657, QUIZ-681. The way on comes first, above the sources, along the reading order the list shows. -->
      <div class="lesson-finish flex flex-col items-start gap-3 mb-8">
        <AppButton
          v-if="lesson.nextLesson"
          :href="withTrack(`?lesson=${encodeURIComponent(lesson.nextLesson.id)}`, lesson.trackId)"
          class="lesson-next-lesson"
        >
          Next lesson: {{ lesson.nextLesson.title }} →
        </AppButton>
        <!-- QUIZ-676. The last lesson ends the branch, so the way back is the filled button. -->
        <p v-if="!lesson.nextLesson" class="lesson-branch-finished">You finished the last lesson in this subject.</p>
        <component :is="lesson.nextLesson ? 'a' : AppButton" :href="backHref" class="lesson-back" :class="{ 'text-accent underline': lesson.nextLesson }">
          {{ lesson.trackId ? 'Go to the track' : 'Go to the start' }}
        </component>
      </div>

      <section class="lesson-sources mb-4">
        <div v-for="claim in lesson.claims" :key="claim.claimId" class="mt-4">
          <div class="flex items-center gap-2 mb-1">
            <span class="px-2 py-0.5 rounded text-(length:--type-xs) font-semibold" :class="gradeClass(claim.grade)">
              {{ claim.grade }}
            </span>
            <span v-if="claim.grade === 'contested'" class="text-(length:--type-sm) font-semibold">The evidence disagrees</span>
          </div>
          <p class="italic">{{ claim.claim }}</p>
          <ul v-if="claim.sources.length > 0" class="space-y-1">
            <li v-for="source in claim.sources" :key="source.n" class="text-(length:--type-sm)">
              <a
                :href="source.url"
                class="underline hover:no-underline"
                target="_blank"
                rel="noopener noreferrer"
              >{{ source.title }}<span class="sr-only"> (opens in a new tab)</span></a>
              <span v-if="source.authors">
                ({{ source.authors }}<template v-if="source.year">, {{ source.year }}</template>)
              </span>
            </li>
          </ul>
        </div>
      </section>

      <p class="lesson-questions mb-4">{{ questionLabel }}</p>
      </div>

      <!-- QUIZ-706. Named, so it differs from the site navigation. -->
      <nav v-if="!onPlayStep" class="lesson-steps flex justify-between gap-3 mt-8" aria-label="Lesson steps">
        <AppButton v-if="stepIndex > 0" variant="secondary" :href="stepHref(stepIndex - 1)" class="lesson-step-back whitespace-nowrap" @click="goToStep($event, stepIndex - 1)">← Back</AppButton>
        <span v-else />
        <AppButton v-if="stepIndex < steps.length - 1" :variant="gameFinished === false ? 'secondary' : 'primary'" :href="stepHref(stepIndex + 1)" class="lesson-step-next" @click="goToStep($event, stepIndex + 1)">Next →</AppButton>
      </nav>
    </template>
  </article>
</template>

<!-- QUIZ-683. Below 1024 px the step buttons sit in one bar at the foot of the
     screen, so Next is in the same place on every step, with no scroll. The
     bar clears the safe area, and the page leaves room for it. -->
<style scoped>
/* QUIZ-693. The page stays 768 px wide for the games, but its prose keeps to
   about 70 characters a line. :deep() reaches the paragraphs a game draws.
   In em, not ch: a zero is wider than most letters, so 62ch holds many more characters. */
.lesson-page:not(.lesson-page--play) :deep(:is(p, li)) {
  max-width: 34em;
}

/* On a wide screen the step buttons sit at the middle of the screen, one on
   each side of the page, so they do not move as a step grows or shrinks.
   Below 1024 px the gutters are too narrow, so the foot bar holds them. */
@media (min-width: 1024px) {
  .lesson-steps {
    position: fixed;
    top: 50%;
    inset-inline: 0;
    max-width: calc(48rem + 15rem);
    margin: 0 auto;
    transform: translateY(-50%);
    pointer-events: none;
  }

  .lesson-steps > * {
    pointer-events: auto;
  }
}

@media (max-width: 1023px) {
  .lesson-page:not(.lesson-page--play) {
    padding-bottom: 88px;
  }

  .lesson-steps {
    position: fixed;
    inset-inline: 0;
    bottom: 0;
    z-index: 10;
    margin: 0;
    padding: 12px 16px max(12px, env(safe-area-inset-bottom));
    background-color: var(--color-surface);
    border-top: 1px solid var(--color-border);
  }
}
</style>
