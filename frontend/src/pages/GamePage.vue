<script setup lang="ts">

import {ref, computed} from "vue";
import Navbar from '../components/Navbar.vue';
import GamePlay from '../features/gameplay/GamePlay.vue';
import GameOver from '../features/game-over/GameOver.vue';
import UserProfile from '../features/user-profile/UserProfile.vue';
import RoleTrack from '../features/role-track/RoleTrack.vue';
import { quizRegistry } from '../quiz-registry/quiz-registry';
import { DEFAULT_TRACK, trackFromLocation } from '../track-link';

const props = defineProps<{ hostAddress: string }>()

// Page navigation state. There is no router, so a screen is a value here and a
// v-if below. QUIZ-298 made the track the one the app opens on, and left
// 'quiz' naming the play and results screens it leads to.
const currentPage = ref<'quiz' | 'user-profile' | 'role-track'>('role-track');

/**
 * QUIZ-129. Every screen in this app is the same URL, so a track could not be
 * bookmarked or sent to anyone. A query param read once at boot is the smaller
 * half of the answer than a router, and it is all a share link needs.
 *
 * It no longer decides which page opens, because the track is the only one.
 * It still decides which track, and an id nothing recognises falls back to the
 * default rather than rendering an empty page. The day a second track exists,
 * that fallback becomes a choice between a 404 and a guess.
 */
const requestedTrack = trackFromLocation(window.location.search) ?? DEFAULT_TRACK.id;

const gameInstance = ref(false);
const gameOver = ref(false);
const finalMMR = ref(0);
const sessionId = ref<string>('');
const questionerType = ref<string>(quizRegistry[0]?.id || '');

// Navigation items for the navbar
const navItems = [
  { id: 'role-track', label: DEFAULT_TRACK.label },
  // { id: 'user-profile', label: 'User Profile' },
];

// Compute the active navigation item
const activeNavItem = computed(() => {
  return currentPage.value;
});

/** QUIZ-155. Why the questions in this sitting look familiar. Not an error. */
const notice = ref<string | null>(null);

const onGameCreated = (
  newSessionId: string,
  newQuestionerType: string,
  newNotice?: string,
) => {
  gameInstance.value = true;
  sessionId.value = newSessionId;
  questionerType.value = newQuestionerType;
  // QUIZ-155. Carried onto the sitting rather than shown on the page that
  // starts it: that page is replaced the moment the sitting begins.
  notice.value = newNotice ?? null;
};

const onGameOver = (mmr: number) => {
  gameOver.value = true;
  finalMMR.value = mmr;
};

const onRestart = () => {
  // QUIZ-120. Finishing returns to the track, which is where every sitting
  // now starts. The track re-fetches on mount, so the branch just climbed
  // shows its new rung without any state carried across.
  currentPage.value = 'role-track';
  gameInstance.value = false;
  gameOver.value = false;
  finalMMR.value = 0;
  sessionId.value = '';
  questionerType.value = quizRegistry[0]?.id || '';
};

// Handle navbar item clicks for navigation
const handleNavClick = (itemId: string) => {
  if (itemId === 'role-track' || itemId === 'user-profile') {
    currentPage.value = itemId;
  }
};

// Handle back button from UserProfile
const handleBackToGame = () => {
  currentPage.value = 'role-track';
};
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- First focusable element, so the keyboard can pass the nav. -->
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:m-3 focus:rounded-lg focus:bg-sage focus:px-4 focus:py-2 focus:text-white"
    >
      Skip to content
    </a>

    <!-- Navbar fixed at top -->
    <div class="sticky top-0 z-50">
      <Navbar
        :items="navItems"
        :active-item="activeNavItem"
        :host-address="props.hostAddress"
        @item-click="handleNavClick"
      />
    </div>

    <!-- Main content area -->
    <main id="main-content" class="flex-1">
      <div class="container mx-auto px-4 py-8">
        <!-- Game Section -->
        <div v-if="currentPage === 'quiz'" class="card">
          <!-- QUIZ-155. The bank came round again. A notice, not an error:
               the sitting started, and the player is told why the questions
               look familiar. -->
          <div v-if="notice && gameInstance && !gameOver" id="recycled-notice" class="error-banner" role="status">
            <span>{{ notice }}</span>
            <button type="button" class="error-dismiss" @click="notice = null">Dismiss</button>
          </div>

          <!-- Game Play Screen -->
          <GamePlay
            v-if="gameInstance && !gameOver"
            :session-id="sessionId"
            :host-address="props.hostAddress"
            :questioner-type="questionerType"
            @game-over="onGameOver"
          />

          <!-- Game Over Screen -->
          <GameOver
            v-if="gameInstance && gameOver"
            :final-mmr="finalMMR"
            :session-id="sessionId"
            :host-address="props.hostAddress"
            :questioner-type="questionerType"
            @restart="onRestart"
          />
        </div>

        <!-- Role Track Section -->
        <div v-else-if="currentPage === 'role-track'">
          <RoleTrack
            :host-address="props.hostAddress"
            :track-id="requestedTrack"
            @game-created="(id, type, note) => { currentPage = 'quiz'; onGameCreated(id, type, note); }"
          />
        </div>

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
