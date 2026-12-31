<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits<{
  back: [];
}>();

// Mock user data - you can replace this with actual data from your backend
const username = ref('Player One');
const userMMR = ref(2000);
const gamesPlayed = ref(0);
const averageAccuracy = ref(0);
const highestMMR = ref(2000);
const totalCorrectAnswers = ref(0);
const totalQuestions = ref(0);
</script>

<template>
  <div>
    <h1>User Profile</h1>

    <div class="profile-container">
      <div class="profile-header">
        <h2>{{ username }}</h2>
        <p>Current MMR: {{ userMMR }}</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <h3>Games Played</h3>
          <p>{{ gamesPlayed }}</p>
        </div>

        <div class="stat-card">
          <h3>Highest MMR</h3>
          <p>{{ highestMMR }}</p>
        </div>

        <div class="stat-card">
          <h3>Average Accuracy</h3>
          <p>{{ averageAccuracy }}%</p>
        </div>

        <div class="stat-card">
          <h3>Total Questions</h3>
          <p>{{ totalCorrectAnswers }} / {{ totalQuestions }}</p>
        </div>
      </div>

      <div class="profile-actions">
        <button @click="emit('back')">Back to Game</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.profile-header {
  text-align: center;
  margin-bottom: 40px;
}

.profile-header h2 {
  font-size: 2rem;
  margin-bottom: 10px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.stat-card {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 20px;
  text-align: center;
}

.stat-card h3 {
  font-size: 1.2rem;
  margin-bottom: 10px;
  color: var(--color-text-secondary);
}

.stat-card p {
  font-size: 2rem;
  font-weight: bold;
  color: var(--color-text-primary);
}

.profile-actions {
  text-align: center;
}

.profile-actions button {
  padding: 12px 24px;
  font-size: 1rem;
  border: none;
  border-radius: 4px;
  background-color: var(--color-accent);
  color: white;
  cursor: pointer;
  transition: background-color 0.3s;
}

.profile-actions button:hover {
  background-color: var(--color-accent-hover);
}
</style>
