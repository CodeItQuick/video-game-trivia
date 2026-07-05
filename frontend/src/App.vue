<script setup lang="ts">
import GamePage from './pages/GamePage.vue'

const hostAddress = import.meta.env.DEV ? 'http://localhost:3000' : '';
</script>

<template>
  <GamePage :host-address="hostAddress" />
</template>
