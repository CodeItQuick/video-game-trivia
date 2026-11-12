<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watchEffect } from 'vue';
import AppButton from '../../components/AppButton.vue';
import { playerId } from '../../player-identity';
import { useAuthSession } from '../../auth-session';
import { SITE_TITLE, pageTitle } from '../../page-title';
import { rememberedStep } from './lesson-steps';

const props = defineProps<{
  hostAddress: string;
  area: string;
}>();

type Summary = { id: string; title: string; questionCount: number; opening: string; minutes: number; group: string | null; status: 'completed' | 'started' | null };
type Listing = { lessons: Summary[]; branchId: string | null; trackId: string | null };

const listing = ref<Listing | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);

const session = useAuthSession();

const load = async () => {
  loading.value = true;
  error.value = null;
  try {
    // QUIZ-658. Identified the way the track is, so the list says what this player completed.
    const token = await session.token();
    const response = await fetch(
      `${props.hostAddress}/api/lessons?area=${encodeURIComponent(props.area)}&player_id=${playerId()}`,
      ...(token ? [{ headers: { Authorization: `Bearer ${token}` } }] : []),
    );
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    listing.value = await response.json();
    void loadBranchLabel();
  } catch {
    error.value = 'The lessons did not load. Check your connection, then try again.';
  } finally {
    loading.value = false;
  }
};

// QUIZ-678. The list API names the branch by id only, and the track holds its label.
// Without it the heading says "Lessons", so a failed read is not worth a banner.
const branchLabel = ref<string | null>(null);
const loadBranchLabel = async () => {
  const { branchId, trackId } = listing.value ?? {};
  if (!branchId || !trackId) return;
  try {
    const response = await fetch(`${props.hostAddress}/api/track?track=${encodeURIComponent(trackId)}`);
    if (!response.ok) return;
    const track: { branches: { id: string; label: string }[] } = await response.json();
    branchLabel.value = track.branches.find(branch => branch.id === branchId)?.label ?? null;
  } catch {
    // The heading stays "Lessons".
  }
};

// QUIZ-629. `#<group title>` from the results screen. The list arrives after
// the page loads, so the browser cannot jump to it alone. jsdom has no scrollIntoView.
const root = ref<HTMLElement | null>(null);

const scrollToLinkedGroup = async () => {
  let wanted: string;
  try {
    wanted = decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return;
  }
  if (!wanted) return;
  await nextTick();
  // The data attribute holds the bank category as sent, because the heading shows it in sentence case. QUIZ-689.
  const heading = [...(root.value?.querySelectorAll<HTMLElement>('.lesson-group-title') ?? [])].find(h => h.dataset.group === wanted);
  heading?.scrollIntoView?.();
};

onMounted(async () => {
  await load();
  await scrollToLinkedGroup();
});

// QUIZ-584. The server sends the lessons in group order, so a section starts where the group changes.
const sections = computed(() => {
  const result: { title: string | null; lessons: Summary[] }[] = [];
  for (const lesson of listing.value?.lessons ?? []) {
    const last = result[result.length - 1];
    if (last && last.title === lesson.group) last.lessons.push(lesson);
    else result.push({ title: lesson.group, lessons: [lesson] });
  }
  return result;
});

// QUIZ-675. A started lesson opens where this browser left it, and a completed one on step 1.
const lessonHref = (lesson: Summary) =>
  lesson.status === 'started' && rememberedStep(lesson.id) > 1 ? `?lesson=${lesson.id}&step=${rememberedStep(lesson.id)}` : `?lesson=${lesson.id}`;
// QUIZ-705. The tab names the branch once the track says what it is called.
watchEffect(() => {
  if (listing.value) document.title = pageTitle(branchLabel.value ? `${branchLabel.value} lessons` : 'Lessons');
});
onUnmounted(() => {
  document.title = SITE_TITLE;
});

// QUIZ-678. One way in: the first lesson in reading order that this player has not completed.
const nextUp = computed(() => listing.value?.lessons.find(lesson => lesson.status !== 'completed') ?? null);
const anyRead = computed(() => listing.value?.lessons.some(lesson => Boolean(lesson.status)) ?? false);
const completedCount = computed(() => listing.value?.lessons.filter(lesson => lesson.status === 'completed').length ?? 0);
// QUIZ-687. The count is of the quiz questions that cite the lesson's claims, not the length of the lesson.
// QUIZ-689. A group title is a bank category in title case, which the quiz tags
// and the results-screen link also use, so only the heading changes case.
// ponytail: lowers every later letter; an acronym in a category would need a list.
const sentenceCase = (title: string) => title.charAt(0) + title.slice(1).toLowerCase();
const questionLabel = (count: number) => (count === 1 ? 'Backs 1 quiz question' : `Backs ${count} quiz questions`);
const backHref = () => (listing.value?.trackId ? `?track=${listing.value.trackId}` : '/');
</script>

<template>
  <section ref="root" class="lesson-list max-w-3xl mx-auto">
    <!-- QUIZ-709. Bars and cards in the places of what replaces them, so the page does not jump. -->
    <div v-if="loading" class="lesson-loading motion-safe:animate-pulse" role="status">
      <span class="sr-only">Loading the lessons…</span>
      <div class="h-5 w-32 rounded bg-border mb-2" />
      <div class="h-9 w-1/2 rounded bg-border mb-1" />
      <div class="h-5 w-36 rounded bg-border mb-4" />
      <div class="h-11 w-72 max-w-full rounded-md bg-border" />
      <ul class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <li v-for="card in 4" :key="card" class="h-48 rounded-lg bg-border" />
      </ul>
    </div>

    <div v-else-if="!listing" class="error-banner" role="alert">
      <span>{{ error }}</span>
      <button type="button" class="error-dismiss" @click="load">Try again</button>
    </div>

    <template v-else>
      <!-- QUIZ-677. The way back sits above the first group, not under 35 cards. -->
      <a :href="backHref()" class="text-sage underline lesson-back inline-block text-(length:--type-sm) mb-2">
        {{ listing.trackId ? 'Back to the track' : 'Go to the start' }}
      </a>
      <!-- QUIZ-694. The heading font, as on the results screens. Libre Baskerville loads at 700. -->
      <h1 class="font-heading text-(length:--type-xl) leading-snug font-bold mb-1">{{ branchLabel ? `${branchLabel} lessons` : 'Lessons' }}</h1>
      <p v-if="listing.lessons.length === 0" class="lesson-list-empty mb-4">No lessons yet</p>
      <template v-else>
        <p class="lesson-list-completed text-(length:--type-sm) mb-4">{{ completedCount }} of {{ listing.lessons.length }} completed</p>
        <AppButton v-if="nextUp" :href="lessonHref(nextUp)" class="lesson-list-continue mb-2">
          {{ anyRead ? 'Continue' : 'Start' }}: {{ nextUp.title }} →
        </AppButton>
        <!-- QUIZ-685. A flex gap does not collapse, so the groups sit 32 px apart, twice the gap between cards. -->
        <div class="lesson-groups flex flex-col gap-8 mt-6">
        <div v-for="section in sections" :key="section.title ?? ''" class="lesson-group">
          <h2 v-if="section.title" :data-group="section.title" class="lesson-group-title font-heading text-(length:--type-lg) leading-snug font-bold mb-3 scroll-mt-24">{{ sentenceCase(section.title) }}</h2>
          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <!-- QUIZ-679. A card of its own: 16 px sides, so the text column is 311 px at 375 px.
                 The title link stretches over the card, so a click anywhere opens the lesson. -->
            <li v-for="lesson in section.lessons" :key="lesson.id" class="lesson-card">
              <div
                class="relative h-full flex flex-col px-4 py-4 rounded-lg"
                :class="lesson.status === 'completed' ? 'lesson-card--completed bg-bg ring-1 ring-border' : 'bg-surface shadow-md'"
              >
                <a :href="lessonHref(lesson)" class="text-sage underline font-semibold text-(length:--type-lg) leading-snug text-pretty lesson-list-title after:absolute after:inset-0">{{ lesson.title }}</a>
                <p class="lesson-list-opening mt-2 text-pretty" :class="{ 'text-text-secondary': lesson.status === 'completed' }">{{ lesson.opening }}</p>
                <!-- The meta lines sit at the foot of the card, so two cards in a row align them. -->
                <div class="mt-auto pt-2 text-(length:--type-sm)">
                  <p>
                    <span class="lesson-list-count">{{ questionLabel(lesson.questionCount) }}</span>
                    <span aria-hidden="true"> · </span>
                    <span class="lesson-list-minutes">{{ lesson.minutes }} min read</span>
                  </p>
                  <!-- QUIZ-658, QUIZ-660. Said in words, so the colour is not the message. -->
                  <p v-if="lesson.status === 'completed'" class="lesson-status lesson-status--completed font-semibold mt-2 text-sage-hover">✓ Completed</p>
                  <p v-else-if="lesson.status === 'started'" class="lesson-status lesson-status--started mt-2">Started</p>
                </div>
              </div>
            </li>
          </ul>
        </div>
        </div>
      </template>
    </template>
  </section>
</template>
