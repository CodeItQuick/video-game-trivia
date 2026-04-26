<script setup lang="ts">
import GamePage from './pages/GamePage.vue'

const hostAddress = '';
</script>

<template>
  <GamePage :host-address="hostAddress" />
</template>
