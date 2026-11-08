<script setup lang="ts">
import { onMounted, ref } from 'vue';
import SimpleCard from '../../components/SimpleCard.vue';

const props = defineProps<{
  hostAddress: string;
  area: string;
}>();

type Summary = { id: string; title: string; questionCount: number; opening: string; minutes: number };
type Listing = { lessons: Summary[]; branchId: string | null; trackId: string | null };

const listing = ref<Listing | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);

const load = async () => {
  loading.value = true;
  error.value = null;
  try {
    const response = await fetch(`${props.hostAddress}/api/lessons?area=${encodeURIComponent(props.area)}`);
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    listing.value = await response.json();
  } catch {
    error.value = 'Failed to load the lessons.';
  } finally {
    loading.value = false;
  }
};

onMounted(load);

const questionLabel = (count: number) => (count === 1 ? '1 question' : `${count} questions`);
const backHref = () => (listing.value?.trackId ? `?track=${listing.value.trackId}` : '/');
</script>

<template>
  <section class="lesson-list max-w-3xl mx-auto">
    <p v-if="loading">Loading the lessons…</p>

    <div v-else-if="!listing" class="error-banner" role="alert">
      <span>{{ error }}</span>
      <button type="button" class="error-dismiss" @click="load">Try again</button>
    </div>

    <template v-else>
      <h1 class="text-2xl font-semibold mb-4">Lessons</h1>
      <p v-if="listing.lessons.length === 0" class="lesson-list-empty mb-4">No lessons yet</p>
      <ul v-else class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <!-- QUIZ-581. The content slot, because the card's own title link calls preventDefault. -->
        <li v-for="lesson in listing.lessons" :key="lesson.id" class="lesson-card">
          <SimpleCard :show-read-more="false" :show-header="false" class="h-full">
            <template #content>
              <a :href="`?lesson=${lesson.id}`" class="text-sage underline font-semibold lesson-list-title">{{ lesson.title }}</a>
              <p class="lesson-list-opening mt-2">{{ lesson.opening }}</p>
              <p class="text-sm mt-2">
                <span class="lesson-list-count">{{ questionLabel(lesson.questionCount) }}</span>
                <span aria-hidden="true"> · </span>
                <span class="lesson-list-minutes">{{ lesson.minutes }} min read</span>
              </p>
            </template>
          </SimpleCard>
        </li>
      </ul>
      <a :href="backHref()" class="text-sage underline lesson-back">
        {{ listing.trackId ? 'Back to the track' : 'Go to the start' }}
      </a>
    </template>
  </section>
</template>
