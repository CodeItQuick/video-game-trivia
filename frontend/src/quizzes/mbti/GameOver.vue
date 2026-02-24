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
    if (stats.mbtiPersonalityType) {
      mbtiType.value = stats.mbtiPersonalityType;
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

    <div v-if="error" class="flex items-center justify-between p-4 mb-4 bg-red-500 bg-opacity-20 border border-red-500 rounded text-red-300">
      <span>{{ error }}</span>
      <button
        type="button"
        class="ml-4 px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded transition-colors text-sm"
        @click="fetchMBTIType"
      >
        Retry
      </button>
    </div>

    <div v-else class="my-8 p-8 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg border-2 border-purple-500/30">
      <p class="text-base text-gray-400 mb-4">Your Personality Type:</p>
      <p class="text-6xl font-bold my-4 text-purple-400 tracking-widest">{{ mbtiType || '...' }}</p>
      <p class="text-2xl font-bold mt-4 text-pink-400">
        {{ getMBTITypeName(mbtiType) }}
      </p>
      <p class="text-sm text-gray-400 mt-4 italic">
        View detailed statistics to learn more about your developer personality!
      </p>
    </div>
  </div>
</template>
