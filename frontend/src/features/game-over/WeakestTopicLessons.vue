<script setup lang="ts">
import { onMounted, ref } from 'vue';

/**
QUIZ-629. A pointer from the results to the lessons for the weakest topic.
A lesson group is titled with a bank category, so a weakest topic whose tag
names a group has lessons. A free descriptive tag names no group and is
skipped. With no such topic, or a failed request, nothing is drawn.
*/
const properties = defineProps<{
  sessionId: string;
  hostAddress: string;
  questionerType: string;
}>();

const area = properties.questionerType.replaceAll('-', '_');
const topic = ref<string>();

const getJson = async (path: string) => {
  const url = `${properties.hostAddress}${path}`;
  const response = await fetch(url);
  if (!response.ok) {
    const serverError = `Server error: ${response.status}`;
    throw new Error(serverError);
  }
  const body = await response.json();
  return body;
};

onMounted(async () => {
  try {
    type Topic = { tag: string };
    const statisticsPath = `/api/statistics?session_id=${properties.sessionId}`;
    const encodedArea = encodeURIComponent(area);
    const lessonsPath = `/api/lessons?area=${encodedArea}`;
    const statisticsRequest = getJson(statisticsPath);
    const lessonsRequest = getJson(lessonsPath);
    const requests = [statisticsRequest, lessonsRequest];
    const [stats, listing] = await Promise.all(requests);
    const lessons = listing.lessons ?? [];
    const lessonGroups = lessons.map((lesson: { group: string | null }) => lesson.group);
    const groups = new Set(lessonGroups);
    const weakestTopics = stats.weakestTopics ?? [];
    const weakestWithLessons = weakestTopics.find((weak: Topic) => {
      const hasLessons = groups.has(weak.tag);
      return hasLessons;
    });
    topic.value = weakestWithLessons?.tag;
  } catch {
    topic.value = undefined;
  }
});
</script>

<template>
  <p v-if="topic" class="weakest-topic-lessons mt-6">
    <a :href="`?lessons=${area}#${encodeURIComponent(topic)}`" class="text-accent underline font-semibold">
      Read the lessons for your weakest topic: {{ topic }}
    </a>
  </p>
</template>
