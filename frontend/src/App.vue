<script setup lang="ts">
import { ref, watch } from 'vue';
import GamePage from './pages/GamePage.vue'
import { useAuthSession } from './auth-session';
import { didClaimHistory, movedMessage } from './claim-history';

const hostAddress = import.meta.env.DEV ? 'http://localhost:3000' : '';

// QUIZ-136. The moment a player logs in, the server knows them by their account
// rather than by this browser's GUID. The history the GUID holds is handed over
// here, or the sitting they just finished stops being theirs.
const session = useAuthSession();

// QUIZ-1131. What the claim moved, said once. Empty says nothing.
const claimNotice = ref('');

watch(
  session.isAuthenticated,
  async loggedIn => {
    if (!loggedIn) {return;}
    const token = await session.token();
    await didClaimHistory(hostAddress, token, moved => { claimNotice.value = movedMessage(moved); });
  },
  { immediate: true },
);
</script>

<template>
  <div v-if="claimNotice" class="claim-notice mx-auto max-w-3xl mt-4 px-4 py-3 flex items-center justify-between gap-4 rounded border border-accent bg-surface text-(length:--type-sm)" role="status">
    <span>{{ claimNotice }}</span>
    <button type="button" class="claim-notice__dismiss text-accent-text underline" @click="claimNotice = ''">Dismiss</button>
  </div>
  <GamePage :host-address="hostAddress" />
</template>
