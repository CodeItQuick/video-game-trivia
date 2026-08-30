<script setup lang="ts">
import { ref, onMounted } from 'vue';

const props = defineProps<{
  sessionId: string;
  hostAddress: string;
}>();

const mbtiType = ref<string>('');
const error = ref<string | null>(null);

const getMBTITypeName = (type: string): string => {
  const typeNames: { [key: string]: string } = {
    'INTJ': '🏰 The Architect',
    'INTP': '🔬 The Logician',
    'ENTJ': '⚔️ The Commander',
    'ENTP': '🎪 The Debater',
    'INFJ': '🔮 The Advocate',
    'INFP': '🎨 The Mediator',
    'ENFJ': '🌟 The Protagonist',
    'ENFP': '🎉 The Campaigner',
    'ISTJ': '📚 The Logistician',
    'ISFJ': '🛡️ The Defender',
    'ESTJ': '👔 The Executive',
    'ESFJ': '🤝 The Consul',
    'ISTP': '🔧 The Virtuoso',
    'ISFP': '🎭 The Adventurer',
    'ESTP': '🏃 The Entrepreneur',
    'ESFP': '🎤 The Entertainer'
  };
  return typeNames[type] || type;
};

const fetchMBTIType = async () => {
  error.value = null;
  try {
    const response = await fetch(`${props.hostAddress}/api/statistics?session_id=${props.sessionId}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    const stats = await response.json();
    if (stats.personalityType) {
      mbtiType.value = stats.personalityType;
    }
  } catch (e) {
    error.value = 'Failed to load your personality type. Please try again.';
  }
};

onMounted(fetchMBTIType);
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the MBTI Personality Quiz by answering 24 questions!</p>

    <div v-if="error" class="error-banner mb-4">
      <span>{{ error }}</span>
      <button
        type="button"
        class="error-dismiss"
        @click="fetchMBTIType"
      >
        Retry
      </button>
    </div>

    <div v-else class="my-8 p-8 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg border-2 border-purple-500/30">
      <p class="text-base text-text-secondary mb-4">Your Personality Type:</p>
      <p class="text-6xl font-bold my-4 text-sage tracking-widest">{{ mbtiType || '...' }}</p>
      <p class="text-2xl font-bold mt-4 text-text-primary">
        {{ getMBTITypeName(mbtiType) }}
      </p>
      <p class="text-sm text-text-secondary mt-4 italic">
        View detailed statistics to learn more about your developer personality!
      </p>
    </div>
  </div>
</template>
