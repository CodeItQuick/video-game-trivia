<script setup lang="ts">

import {defineAsyncComponent, ref} from "vue";
import Navbar from '../components/TheNavbar.vue';
import GamePlay from '../features/gameplay/GamePlay.vue';
import GameOver from '../features/game-over/GameOver.vue';
import UserProfile from '../features/user-profile/UserProfile.vue';
import RoleTrack from '../features/role-track/RoleTrack.vue';
import { quizRegistry } from '../quiz-registry/quiz-registry';
import { startQuiz } from '../start-quiz';
import { useAuthSession } from '../auth-session';
import { lessonLinkFromLocation, lessonTrackFromLocation } from '../lesson-link';
import { DEFAULT_TRACK, LISTED_TRACKS, trackFromLocation } from '../track-link';
import absentValues from '../absent.json';

const { absent } = absentValues;

const properties = defineProps<{ hostAddress: string }>()

type HomePage = 'role-track' | 'not-found' | 'lesson' | 'lesson-list' | 'folklore' | 'progress' | 'mistakes' | 'reviews' | 'practice';

/**
QUIZ-129. Every screen in this app is the same URL, so a track could not be
bookmarked or sent to anyone. A query param read once at boot is the smaller
half of the answer than a router, and it is all a share link needs.

QUIZ-308. No param opens the first track, and the navbar names every track.
An id nothing recognises opens a not-found screen rather than a guess.
*/
const trackLink = trackFromLocation(globalThis.location.search);
// QUIZ-539. A lesson link wins over the track param and opens no track.
const lessonLink = lessonLinkFromLocation(globalThis.location.search);
const requestedLesson: string | undefined = lessonLink.kind === 'lesson' ? lessonLink.id : undefined;
const requestedStep = lessonLink.kind === 'lesson' ? lessonLink.step : 1;
const requestedLessonArea: string | undefined = lessonLink.kind === 'list' ? lessonLink.area : undefined;
const requestedFolkloreArea: string | undefined = lessonLink.kind === 'folklore' ? lessonLink.area : undefined;
const requestedProgressArea: string | undefined = lessonLink.kind === 'progress' ? lessonLink.area : undefined;
const requestedPractice: string | undefined = lessonLink.kind === 'practice' ? lessonLink.id : undefined;
const lessonTrack = lessonTrackFromLocation(globalThis.location.search);
const FolkloreList = defineAsyncComponent(() => import('../features/lessons/FolkloreList.vue'));
const LessonList = defineAsyncComponent(() => import('../features/lessons/LessonList.vue'));
const LessonPage = defineAsyncComponent(() => import('../features/lessons/LessonPage.vue'));
const ProgressPage = defineAsyncComponent(() => import('../features/progress/ProgressPage.vue'));
const MistakesPage = defineAsyncComponent(() => import('../features/learning/MistakesPage.vue'));
const ReviewsPage = defineAsyncComponent(() => import('../features/learning/ReviewsPage.vue'));
const PracticePage = defineAsyncComponent(() => import('../features/learning/PracticePage.vue'));
const isLessonPage = lessonLink.kind !== 'none';

function trackToOpen(): string | undefined {
  if (isLessonPage) {return undefined;}
  if (trackLink.kind === 'track') {return trackLink.id;}
  if (trackLink.kind === 'none') {return DEFAULT_TRACK.id;}
  return undefined;
}

function homePageToOpen(): HomePage {
  if (requestedLesson) {return 'lesson';}
  if (requestedLessonArea) {return 'lesson-list';}
  if (requestedFolkloreArea) {return 'folklore';}
  if (requestedProgressArea) {return 'progress';}
  if (requestedPractice) {return 'practice';}
  if (lessonLink.kind === 'mistakes') {return 'mistakes';}
  if (lessonLink.kind === 'reviews') {return 'reviews';}
  if (requestedTrack) {return 'role-track';}
  return 'not-found';
}

const requestedTrack = trackToOpen();
const homePage = homePageToOpen();

// Page navigation state. There is no router, so a screen is a value here and a
// v-if below. 'quiz' names the play and results screens a track leads to.
const currentPage = ref<'quiz' | 'user-profile' | HomePage>(homePage);

const gameInstance = ref(false);
const gameOver = ref(false);
const finalMMR = ref(0);
const correctAnswers = ref(0);
/**
QUIZ-890. The one topic a sitting was drafted to. Play again keeps it.
*/
const topic = ref<string | null>(absent);
const sessionId = ref<string>('');
const firstQuizId = quizRegistry[0]?.id || '';
const questionerType = ref<string>(firstQuizId);

// One navbar item per track, keyed by track id.
const navItems = LISTED_TRACKS.map(track => ({ id: track.id, label: track.label }));
const activeNavItem = requestedTrack ?? (homePage === 'mistakes' ? 'mistakes' : '');

/**
QUIZ-155. Why the questions in this sitting look familiar. Not an error.
*/
const notice = ref<string | null>(absent);
/**
QUIZ-628. Why "Play again" did not start. Cleared by any start.
*/
const replayError = ref<string | null>(absent);

/**
QUIZ-1174. Practice of the mistakes of the sitting on screen. It covers the
results, which wait behind it with the same score.
*/
const resultsPractice = ref<string>();

const onGameCreated = (
  newSessionId: string,
  newQuestionerType: string,
  newNotice: string | null = absent,
) => {
  gameInstance.value = true;
  // The navbar can leave the results without a restart, so a new quiz clears them.
  gameOver.value = false;
  resultsPractice.value = undefined;
  sessionId.value = newSessionId;
  questionerType.value = newQuestionerType;
  // QUIZ-155. Carried onto the sitting rather than shown on the page that
  // starts it: that page is replaced the moment the sitting begins.
  notice.value = newNotice;
  replayError.value = absent;
};

const onGameOver = (mmr: number, correct: number) => {
  gameOver.value = true;
  finalMMR.value = mmr;
  correctAnswers.value = correct;
};

const onRestart = () => {
  // QUIZ-120. Finishing returns to the track, which is where every sitting
  // now starts. The track re-fetches on mount, so the branch just climbed
  // shows its new rung without any state carried across.
  // QUIZ-889. A sitting started from a branch's lessons returns there, since
  // that page opened with no track to go back to.
  currentPage.value = homePage;
  gameInstance.value = false;
  gameOver.value = false;
  finalMMR.value = 0;
  sessionId.value = '';
  questionerType.value = quizRegistry[0]?.id || '';
};

/**
QUIZ-628. The same quiz again, through the path a branch start takes. A quiz on
one topic repeats its topic (QUIZ-1400).
*/
const session = useAuthSession();

const onReplay = async () => {
  replayError.value = absent;
  const type = questionerType.value;
  const draftedTopics = topic.value ? [topic.value] : [];
  const token = await session.token();
  const started = await startQuiz(properties.hostAddress, type, draftedTopics, token);
  if (!started.sessionId) {
    replayError.value = started.error;
    return;
  }
  finalMMR.value = 0;
  onGameCreated(started.sessionId, type, started.notice);
};

// The open track returns to its page. Another track is a new URL, since the
// track is read once at boot.
const handleNavClick = (trackId: string) => {
  if (trackId === requestedTrack) {currentPage.value = 'role-track';}
  else {
    const trackQuery = `?track=${trackId}`;
    globalThis.location.assign(trackQuery);
  }
};

// Handle back button from UserProfile
const handleBackToGame = () => {
  currentPage.value = homePage;
};
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- First focusable element, so the keyboard can pass the nav. -->
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:m-3 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
    >
      Skip to content
    </a>

    <!-- Navbar fixed at top -->
    <div class="sticky top-0 z-50">
      <Navbar
        :items="navItems"
        :active-item="activeNavItem"
        :host-address="properties.hostAddress"
        @item-click="handleNavClick"
      />
    </div>

    <!-- Main content area -->
    <main id="main-content" class="flex-1">
      <div class="container mx-auto px-6 py-8">
        <!-- Game Section -->
        <div v-if="currentPage === 'quiz'" class="card max-w-290 mx-auto">
          <!-- QUIZ-155. The bank came round again. A notice, not an error:
               the sitting started, and the player is told why the questions
               look familiar. -->
          <div v-if="notice && gameInstance && !gameOver" id="recycled-notice" class="error-banner mb-6" role="status">
            <span>{{ notice }}</span>
            <button type="button" class="error-dismiss" @click="notice = null">Dismiss</button>
          </div>

          <!-- Game Play Screen -->
          <GamePlay
            v-if="gameInstance && !gameOver"
            :session-id="sessionId"
            :host-address="properties.hostAddress"
            :questioner-type="questionerType"
            :topic="topic"
            @game-over="onGameOver"
            @quit="onRestart"
          />

          <div v-if="replayError && gameOver" id="replay-error" class="error-banner mb-6" role="alert">
            <span>{{ replayError }}</span>
          </div>

          <!-- Game Over Screen -->
          <PracticePage
            v-if="resultsPractice"
            :host-address="properties.hostAddress"
            :session-id="resultsPractice"
            back-label="Back to your results"
            @back="resultsPractice = undefined"
          />
          <GameOver
            v-else-if="gameInstance && gameOver"
            :final-mmr="finalMMR"
            :correct-answers="correctAnswers"
            :session-id="sessionId"
            :host-address="properties.hostAddress"
            :questioner-type="questionerType"
            :topic="topic"
            @restart="onRestart"
            @replay="onReplay"
            @practice="id => { resultsPractice = id; }"
          />
        </div>

        <!-- Role Track Section -->
        <div v-else-if="currentPage === 'role-track' && requestedTrack">
          <RoleTrack
            :host-address="properties.hostAddress"
            :track-id="requestedTrack"
            @game-created="(id, type, note, drafted?: string) => { currentPage = 'quiz'; topic = drafted ?? null; onGameCreated(id, type, note); }"
          />
        </div>

        <!-- QUIZ-539. A lesson is read outside any sitting. -->
        <div v-else-if="currentPage === 'lesson' && requestedLesson">
          <LessonPage :host-address="properties.hostAddress" :lesson-id="requestedLesson" :step="requestedStep" :track="lessonTrack" />
        </div>

        <!-- QUIZ-540. The lessons of one branch. -->
        <div v-else-if="currentPage === 'lesson-list' && requestedLessonArea">
          <LessonList
            :host-address="properties.hostAddress"
            :area="requestedLessonArea"
            :track="lessonTrack"
            @game-created="(id, type, note, drafted) => { currentPage = 'quiz'; topic = drafted ?? null; onGameCreated(id, type, note); }"
          />
        </div>

        <!-- QUIZ-492. The folklore of one area. -->
        <div v-else-if="currentPage === 'folklore' && requestedFolkloreArea">
          <FolkloreList :host-address="properties.hostAddress" :area="requestedFolkloreArea" :track="lessonTrack" />
        </div>
        <!-- QUIZ-1126. The progress of one branch. -->
        <div v-else-if="currentPage === 'progress' && requestedProgressArea">
          <ProgressPage :host-address="properties.hostAddress" :area="requestedProgressArea" :track-id="lessonTrack" />
        </div>
        <!-- E87, E88. The mistakes, the reviews, and one session of either. -->
        <MistakesPage v-else-if="currentPage === 'mistakes'" :host-address="properties.hostAddress" />
        <ReviewsPage v-else-if="currentPage === 'reviews'" :host-address="properties.hostAddress" :track="lessonTrack" />
        <PracticePage v-else-if="currentPage === 'practice' && requestedPractice" :host-address="properties.hostAddress" :session-id="requestedPractice" :track="lessonTrack" />
        <!-- QUIZ-308. A broken link says it is broken. -->
        <section v-else-if="currentPage === 'not-found'" id="track-not-found" class="card max-w-290 mx-auto">
          <h1 class="text-2xl font-semibold mb-4">Track not found</h1>
          <p class="mb-4">This link names a track that does not exist.</p>
          <a href="/" class="text-accent underline">Go to the start</a>
        </section>

        <!-- User Profile Section -->
        <div v-else-if="currentPage === 'user-profile'">
          <UserProfile @back="handleBackToGame" />
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
</style>
