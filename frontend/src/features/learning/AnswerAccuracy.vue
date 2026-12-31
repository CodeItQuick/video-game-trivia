<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { sentenceCase } from '../../progress';
import { mistakesHref, shareText, timeZone, useFreshOnReturn, useLearningApi, type Tally } from '../../learning';
import type { LearningResponse } from './learning-types';

/**
QUIZ-1188 and QUIZ-1192. How many answers of a branch are right, and which
topics are weak. A lesson that is read does not change either one.
*/
const properties = defineProps<{
  hostAddress: string;
  trackId: string;
  questionerType: string;
  topics: { title: string; href: string }[];
}>();

const api = useLearningApi(properties.hostAddress);
const learning = ref<LearningResponse>();
const error = ref(false);

const load = async () => {
  error.value = false;
  try {
    learning.value = await api.get<LearningResponse>('/api/learning', { track: properties.trackId, tz: timeZone() });
  } catch {
    error.value = true;
  }
};
onMounted(load);
useFreshOnReturn(load);

const accuracy = computed(() => learning.value?.accuracy[properties.questionerType]);
// The server sends the weakest first.
const strengths = computed(() => learning.value?.strengths.filter(strength => strength.questionerType === properties.questionerType) ?? []);
const weak = computed(() => strengths.value.filter(strength => strength.state === 'weak'));

const ENOUGH = 10;
const stateText = (title: string): string => {
  const strength = strengths.value.find(candidate => candidate.topic === title);
  if (!strength) {return 'Not started';}
  if (strength.state === 'unsure') {return `Not enough answers yet (${strength.all.answered} of ${ENOUGH})`;}
  return strength.state === 'weak' ? 'Needs work' : 'You know this';
};
const accuracyText = (tally: Tally | undefined): string => (tally ? shareText(tally) : 'No answers yet');
const lessonsHref = (title: string) => properties.topics.find(topic => topic.title === title)?.href;
const practiceTopicHref = (title: string) => mistakesHref({ type: properties.questionerType, topic: title, from: properties.trackId });
</script>

<template>
  <section class="answer-accuracy mb-8" aria-labelledby="answer-accuracy">
    <h2 id="answer-accuracy" class="font-heading text-(length:--type-lg) font-bold mb-2">Your answers</h2>

    <div v-if="error" class="error-banner" role="alert">
      <span>Your answers did not load. Check your connection, then try again.</span>
      <button type="button" class="error-dismiss" @click="load">Try again</button>
    </div>
    <p v-else-if="!learning" class="text-text-secondary text-(length:--type-sm)" role="status">Loading your answers…</p>

    <template v-else>
      <p class="answer-accuracy__branch mb-4">Quiz answers right in this subject: <strong class="tabular-nums">{{ accuracyText(accuracy) }}</strong></p>

      <template v-if="weak.length > 0">
        <h3 class="font-semibold mb-2">Topics that need work</h3>
        <ul class="answer-accuracy__weak flex flex-col gap-2 mb-4">
          <li v-for="strength in weak" :key="strength.topic" class="p-3 rounded-lg border border-border bg-surface text-(length:--type-sm)">
            <p class="font-semibold">{{ sentenceCase(strength.topic) }}</p>
            <p class="tabular-nums">Last {{ strength.recent.answered }} answers: {{ shareText(strength.recent) }} right</p>
            <p class="flex flex-wrap gap-x-4">
              <a v-if="lessonsHref(strength.topic)" class="text-link" :href="lessonsHref(strength.topic)">Lessons</a>
              <a class="text-link" :href="practiceTopicHref(strength.topic)">Practice your mistakes</a>
            </p>
          </li>
        </ul>
      </template>

      <ul class="answer-accuracy__topics flex flex-col text-(length:--type-sm)">
        <li v-for="topic in topics" :key="topic.title" class="flex flex-wrap justify-between gap-x-4 py-2 border-b border-border">
          <span>{{ sentenceCase(topic.title) }}</span>
          <span class="tabular-nums text-text-secondary">{{ accuracyText(accuracy?.topics[topic.title]) }} · {{ stateText(topic.title) }}</span>
        </li>
      </ul>
      <details class="mt-2 text-(length:--type-sm)">
        <summary class="cursor-pointer font-semibold py-2">How these are calculated</summary>
        <ul class="mt-2 flex flex-col gap-1 list-disc pl-5">
          <li><strong>The share</strong>: your right quiz answers, as a share of all your quiz answers. Practice and reviews do not count.</li>
          <li><strong>Needs work</strong>: fewer than 7 of your last 10 answers to the topic were right. These 10 include practice and reviews, so a topic leaves the list when you improve.</li>
          <li><strong>You know this</strong>: 7 or more of your last 10 answers were right.</li>
        </ul>
      </details>
    </template>
  </section>
</template>
