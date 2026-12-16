<script setup lang="ts">
import { onMounted, ref } from 'vue';

/**
 * QUIZ-629. A pointer from the results to the lessons for the weakest topic.
 * A lesson group is titled with a bank category, so a weakest topic whose tag
 * names a group has lessons. A free descriptive tag names no group and is
 * skipped. With no such topic, or a failed request, nothing is drawn.
 */
const props = defineProps<{
  sessionId: string;
  hostAddress: string;
  questionerType: string;
}>();

type Topic = { tag: string };

const area = props.questionerType.replace(/-/g, '_');
const topic = ref<string | null>(null);

const getJson = async (path: string) => {
  const response = await fetch(`${props.hostAddress}${path}`);
  if (!response.ok) {throw new Error(`Server error: ${response.status}`);}
  return response.json();
};

onMounted(async () => {
  try {
    const [stats, listing] = await Promise.all([
      getJson(`/api/statistics?session_id=${props.sessionId}`),
      getJson(`/api/lessons?area=${encodeURIComponent(area)}`),
    ]);
    const groups = new Set((listing.lessons ?? []).map((lesson: { group: string | null }) => lesson.group));
    topic.value = (stats.weakestTopics ?? []).find((weak: Topic) => groups.has(weak.tag))?.tag ?? null;
  } catch {
    topic.value = null;
  }
});
</script>

<template>
  <p v-if="topic" class="weakest-topic-lessons mt-6">
    <a :href="`?lessons=${area}#${encodeURIComponent(topic)}`" class="text-sage underline font-semibold">
      Read the lessons for your weakest topic: {{ topic }}
    </a>
  </p>
</template>
