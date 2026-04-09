<script setup lang="ts">
import GamePage from './pages/GamePage.vue'

// const hostAddress = 'http://localhost:3000';
const hostAddress = 'https://video-game-trivia.vercel.app/';
</script>

<template>
  <GamePage :host-address="hostAddress" />
</template>
