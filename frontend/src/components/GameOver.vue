<script setup lang="ts">
import { ref } from 'vue';
import Statistics from './Statistics.vue';

defineProps<{
  currentPlayer: string;
  finalMmr: number;
}>();

const emit = defineEmits<{
  restart: [];
}>();

const showStatistics = ref(false);
const hostAddress = true ? 'http://localhost:3000': '';

const getRankName = (mmr: number): string => {
  if (mmr < 2000) return '📉 Below Average';
  if (mmr < 2500) return '🥉 Herald/Guardian';
  if (mmr < 3000) return '🥈 Crusader';
  if (mmr < 3500) return '⚔️ Archon';
  if (mmr < 4000) return '🏅 Legend';
  if (mmr < 4500) return '💎 Ancient';
  if (mmr < 5000) return '👑 Divine';
  if (mmr < 5500) return '⚡ Divine V';
  return '🏆 Immortal';
};

const getRankClass = (mmr: number): string => {
  if (mmr < 2000) return 'rank-low';
  if (mmr < 3000) return 'rank-low-mid';
  if (mmr < 4000) return 'rank-mid';
  if (mmr < 5000) return 'rank-high';
  return 'rank-immortal';
};

const requestNewInstance = async () => {
  const gameInstanceResponse = await fetch(`${hostAddress}/api/`).then(x => x.json());
  console.log(gameInstanceResponse);

  if (gameInstanceResponse?.gameInstanceMade) {
    emit('restart');
  }
};
</script>

<template>
  <div class="game-over">
    <h1>Game Over! Congratulations {{ currentPlayer }}!</h1>
    <p class="completion-message">You completed the Dota 2 IQ Test with 10/10 correct answers!</p>

    <div class="mmr-display">
      <p class="mmr-label">Your Final MMR:</p>
      <p class="mmr-value">{{ finalMmr }}</p>
      <p class="mmr-rank" :class="getRankClass(finalMmr)">
        {{ getRankName(finalMmr) }}
      </p>
    </div>

    <div class="button-group">
      <button
        type="button"
        @click="showStatistics = true"
        class="stats-button"
      >
        📊 View Detailed Statistics
      </button>

      <button
        type="button"
        @click="requestNewInstance"
        class="new-game-button"
      >
        🔄 Start New Game
      </button>
    </div>

    <Statistics
      :show="showStatistics"
      @close="showStatistics = false"
    />
  </div>
</template>

<style scoped>
.game-over {
  padding: 1rem;
  text-align: center;
}

.completion-message {
  font-size: 1.2rem;
  margin: 1rem 0;
}

.mmr-display {
  margin: 2rem 0;
  padding: 1.5rem;
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
}

.mmr-label {
  font-size: 1rem;
  color: #ccc;
  margin-bottom: 0.5rem;
}

.mmr-value {
  font-size: 3rem;
  color: #61dafb;
  font-weight: bold;
  margin: 0.5rem 0;
}

.mmr-rank {
  font-size: 1.5rem;
  font-weight: bold;
  margin-top: 0.5rem;
}

.rank-low {
  color: #ff4444;
}

.rank-low-mid {
  color: #ff9944;
}

.rank-mid {
  color: #ffdd44;
}

.rank-high {
  color: #44ff44;
}

.rank-immortal {
  color: #ff44ff;
  text-shadow: 0 0 10px #ff44ff;
}

.button-group {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 2rem;
}

.stats-button,
.new-game-button {
  padding: 1rem 2rem;
  font-size: 1.1rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 600;
}

.stats-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.stats-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.new-game-button {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.new-game-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(245, 87, 108, 0.4);
}
</style>

