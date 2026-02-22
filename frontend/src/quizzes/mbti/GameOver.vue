<script setup lang="ts">
import { ref, onMounted } from 'vue';

const props = defineProps<{
  sessionId: string;
  hostAddress: string;
}>();

const mbtiType = ref<string>('');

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

onMounted(async () => {
  try {
    const stats = await fetch(`${props.hostAddress}/api/statistics?session_id=${props.sessionId}`).then(x => x.json());
    if (stats.mbtiPersonalityType) {
      mbtiType.value = stats.mbtiPersonalityType;
    }
  } catch (error) {
    console.error('Error fetching MBTI type:', error);
  }
});
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the MBTI Personality Quiz by answering 24 questions!</p>

    <div class="my-8 p-8 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg border-2 border-purple-500/30">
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
