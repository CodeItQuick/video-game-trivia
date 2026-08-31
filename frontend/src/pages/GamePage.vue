<script setup lang="ts">

import {ref, computed} from "vue";
import Navbar from '../components/Navbar.vue';
import GameLobby from '../features/lobby/GameLobby.vue';
import PlayerSetup from '../features/player-setup/PlayerSetup.vue';
import GamePlay from '../features/gameplay/GamePlay.vue';
import GameOver from '../features/game-over/GameOver.vue';
import UserProfile from '../features/user-profile/UserProfile.vue';
import RoleTrack from '../features/role-track/RoleTrack.vue';
import { quizRegistry } from '../quiz-registry/quiz-registry';
import { trackFromLocation } from '../track-link';

const props = defineProps<{ hostAddress: string }>()

// Page navigation state. QUIZ-118 adds the third value: there is no router, so a
// screen is a value here and a v-if below.
const currentPage = ref<'developer-quiz' | 'user-profile' | 'role-track'>('developer-quiz');

/**
 * QUIZ-129. Every screen in this app is the same URL, so a track could not be
 * bookmarked or sent to anyone. A query param read once at boot is the smaller
 * half of the answer than a router, and it is all a share link needs.
 *
 * An id nothing recognises lands on the lobby rather than on an empty track.
 */
const requestedTrack = trackFromLocation(window.location.search);
if (requestedTrack) currentPage.value = 'role-track';

const gameInstance = ref(false);
const playersAdded = ref(false);
const gameOver = ref(false);
const currentPlayer = ref('Jeff');
const winner = ref('');
const finalMMR = ref(0);
const sessionId = ref<string>('');
const questionerType = ref<string>(quizRegistry[0]?.id || '');

// Navigation items for the navbar
const navItems = [
  { id: 'developer-quiz', label: 'Developer Quizzes' },
  // { id: 'user-profile', label: 'User Profile' },
];

// Compute the active navigation item
const activeNavItem = computed(() => {
  return currentPage.value;
});

// QUIZ-120. Where the sitting was started from, so finishing returns there. A
// player who came through the track is following it, and dropping them on the
// lobby loses their place in it.
const startedFromTrack = ref(false);

const onGameCreated = (newSessionId: string, newQuestionerType: string, fromTrack = false) => {
  gameInstance.value = true;
  sessionId.value = newSessionId;
  questionerType.value = newQuestionerType;
  startedFromTrack.value = fromTrack;
};

const onPlayersAdded = (playerName: string) => {
  playersAdded.value = true;
  currentPlayer.value = playerName;
};

const onGameOver = (winnerName: string, mmr: number) => {
  gameOver.value = true;
  winner.value = winnerName;
  finalMMR.value = mmr;
};

const onRestart = () => {
  // The track re-fetches on mount, so the branch just climbed shows its new
  // rung without any state carried across.
  currentPage.value = startedFromTrack.value ? 'role-track' : 'developer-quiz';
  startedFromTrack.value = false;
  gameInstance.value = false;
  playersAdded.value = false;
  gameOver.value = false;
  winner.value = '';
  finalMMR.value = 0;
  sessionId.value = '';
  questionerType.value = quizRegistry[0]?.id || '';
};

// Handle navbar item clicks for navigation
const handleNavClick = (itemId: string) => {
  if (itemId === 'developer-quiz' || itemId === 'user-profile') {
    currentPage.value = itemId;
  }
};

// Handle back button from UserProfile
const handleBackToGame = () => {
  currentPage.value = 'developer-quiz';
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
        <div v-if="currentPage === 'developer-quiz'" class="card">
          <!-- Game Lobby Screen -->
          <GameLobby
            v-if="!gameInstance && !playersAdded && !gameOver"
            :game-instance="gameInstance"
            :host-address="props.hostAddress"
            @game-created="onGameCreated"
            @open-track="currentPage = 'role-track'"
          />

          <!-- Player Setup Screen -->
          <PlayerSetup
            v-if="gameInstance && !playersAdded && !gameOver"
            :game-instance="gameInstance"
            :session-id="sessionId"
            :host-address="props.hostAddress"
            :questioner-type="questionerType"
            @players-added="onPlayersAdded"
          />

          <!-- Game Play Screen -->
          <GamePlay
            v-if="gameInstance && playersAdded && !gameOver"
            :initial-player="currentPlayer"
            :session-id="sessionId"
            :host-address="props.hostAddress"
            :questioner-type="questionerType"
            @game-over="onGameOver"
          />

          <!-- Game Over Screen -->
          <GameOver
            v-if="gameInstance && playersAdded && gameOver"
            :current-player="winner"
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
            :track-id="requestedTrack ?? undefined"
            @back="handleBackToGame"
            @game-created="(id, type) => { currentPage = 'developer-quiz'; onGameCreated(id, type, true); }"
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
