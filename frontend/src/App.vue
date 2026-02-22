<script setup lang="ts">
import GamePage from './pages/GamePage.vue'

const hostAddress = 'http://localhost:3000';
</script>

<template>
  <GamePage msg="Developer Knowledge Quiz" :host-address="hostAddress" />
</template>
