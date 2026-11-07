<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { gradeClass } from '../../components/grade-class';
import GraphicView from './graphics/GraphicView.vue';
import type { LessonView } from './lesson-types';

const props = defineProps<{
  hostAddress: string;
  lessonId: string;
}>();

const lesson = ref<LessonView | null>(null);
const loading = ref(true);
const notFound = ref(false);
const error = ref<string | null>(null);

const load = async () => {
  loading.value = true;
  error.value = null;
  notFound.value = false;
  try {
    const response = await fetch(`${props.hostAddress}/api/lessons/${encodeURIComponent(props.lessonId)}`);
    if (response.status === 404) {
      notFound.value = true;
      return;
    }
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    lesson.value = await response.json();
  } catch {
    error.value = 'Failed to load the lesson.';
  } finally {
    loading.value = false;
  }
};

onMounted(load);

const questionLabel = computed(() =>
  lesson.value?.questionCount === 1 ? '1 question' : `${lesson.value?.questionCount} questions`
);
const backHref = computed(() => (lesson.value?.trackId ? `?track=${lesson.value.trackId}` : '/'));
</script>

<template>
  <article class="lesson-page">
    <p v-if="loading">Loading the lesson…</p>

    <section v-else-if="notFound" id="lesson-not-found" class="card">
      <h1 class="text-2xl font-semibold mb-4">Lesson not found</h1>
      <a href="/" class="text-sage underline">Go to the start</a>
    </section>

    <div v-else-if="!lesson" class="error-banner" role="alert">
      <span>{{ error }}</span>
      <button type="button" class="error-dismiss" @click="load">Try again</button>
    </div>

    <template v-else>
      <h1 class="text-2xl font-semibold mb-4">{{ lesson.title }}</h1>
      <p class="lesson-idea mb-4">{{ lesson.idea }}</p>

      <section class="lesson-show mb-4">
        <p v-if="lesson.show.illustrative" class="text-sm font-semibold uppercase tracking-wide">Example</p>
        <GraphicView :graphic="lesson.show.graphic" :alt="lesson.show.alt" />
      </section>

      <section class="lesson-why mb-4">
        <p v-for="paragraph in lesson.why" :key="paragraph">{{ paragraph }}</p>
      </section>

      <section class="lesson-evidence mb-4">
        <div v-for="item in lesson.evidence" :key="item.text">
          <p>{{ item.text }}</p>
          <GraphicView v-if="item.graphic" :graphic="item.graphic" :alt="item.alt ?? ''" />
        </div>
      </section>

      <section v-if="lesson.myth" class="lesson-myth mb-4">
        <p>{{ lesson.myth.text }}</p>
      </section>

      <section class="lesson-apply mb-4">
        <ul class="space-y-1">
          <li v-for="step in lesson.apply" :key="step.text">
            {{ step.text }}
            <span v-if="!step.claimId" class="text-sm italic">Ungraded advice</span>
          </li>
        </ul>
      </section>

      <section class="lesson-sources mb-4">
        <div v-for="claim in lesson.claims" :key="claim.claimId" class="mt-4">
          <div class="flex items-center gap-2 mb-1">
            <span class="px-2 py-0.5 rounded text-xs font-bold" :class="gradeClass(claim.grade)">
              {{ claim.grade }}
            </span>
            <span v-if="claim.grade === 'contested'" class="text-sm font-semibold">The evidence disagrees</span>
          </div>
          <p class="italic">{{ claim.claim }}</p>
          <ul v-if="claim.sources.length" class="space-y-1">
            <li v-for="source in claim.sources" :key="source.n" class="text-sm">
              <a
                :href="source.url"
                class="underline hover:no-underline"
                target="_blank"
                rel="noopener noreferrer"
              >{{ source.title }}</a>
              <span v-if="source.authors">
                ({{ source.authors }}<template v-if="source.year">, {{ source.year }}</template>)
              </span>
            </li>
          </ul>
        </div>
      </section>

      <p class="lesson-questions mb-4">{{ questionLabel }}</p>
      <a :href="backHref" class="text-sage underline lesson-back">
        {{ lesson.trackId ? 'Back to the track' : 'Go to the start' }}
      </a>
    </template>
  </article>
</template>
