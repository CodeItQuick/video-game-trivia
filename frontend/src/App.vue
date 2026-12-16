<script setup lang="ts">
import { watch } from 'vue';
import GamePage from './pages/GamePage.vue'
import { useAuthSession } from './auth-session';
import { didClaimHistory } from './claim-history';

const hostAddress = import.meta.env.DEV ? 'http://localhost:3000' : '';

// QUIZ-136. The moment a player logs in, the server knows them by their account
// rather than by this browser's GUID. The history the GUID holds is handed over
// here, or the sitting they just finished stops being theirs.
const session = useAuthSession();

watch(
  session.isAuthenticated,
  async loggedIn => {
    if (!loggedIn) {return;}
    const token = await session.token();
    await didClaimHistory(hostAddress, token);
  },
  { immediate: true },
);
</script>

<template>
  <GamePage :host-address="hostAddress" />
</template>
