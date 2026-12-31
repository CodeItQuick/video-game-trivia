<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';
import AppButton from '../../components/AppButton.vue';
import PracticeStart from './PracticeStart.vue';
import SubjectFilter from './SubjectFilter.vue';
import { withTrack } from '../../lesson-link';
import { SITE_TITLE, pageTitle } from '../../page-title';
import { dateTimeText, sentenceCase } from '../../progress';
import {
  countOf, practiceHref, shareText, timeZone, useFreshOnReturn, useLearningApi,
  type PracticeScope, type SubjectFilters, type Tally, type Unfinished,
} from '../../learning';

/**
QUIZ-1181 and QUIZ-1184. What is due, a review of the length and the subject
that the player wants, and how well the reviews went.
*/
const properties = defineProps<{ hostAddress: string; track?: string }>();

type Retention = {
  enough: number;
  sessionLength: number;
  due: number;
  nextReviewAt: string | null;
  unfinished: Unfinished | null;
  windows: (Tally & { days: number })[];
  topics: (Tally & { questionerType: string; branch: string; topic: string | null })[];
  inReview: number;
  recalled: number;
  difficult: { claim: string; misses: number; branch: string; topic: string | null }[];
  upcoming: { day: string; count: number }[];
  history: (Tally & { id: string; at: string })[];
  filters: SubjectFilters;
};

const api = useLearningApi(properties.hostAddress);
const scope = ref<PracticeScope>({});
const retention = ref<Retention>();
const error = ref(false);

// The number of the last request, so a slow answer to an old subject is dropped.
const lastRequest = ref(0);
const load = async () => {
  lastRequest.value += 1;
  const request = lastRequest.value;
  error.value = false;
  try {
    const { track, type, topic } = scope.value;
    const answer = await api.get<Retention>('/api/retention', { track, type, topic, tz: timeZone() });
    if (request === lastRequest.value) {retention.value = answer;}
  } catch {
    if (request === lastRequest.value) {error.value = true;}
  }
};

watch(scope, load);
useFreshOnReturn(load);
onMounted(() => {
  document.title = pageTitle('Your reviews');
  void load();
});
onUnmounted(() => {
  document.title = SITE_TITLE;
});

// The server sends a calendar day, so noon keeps it that day in every zone.
const dayText = (day: string) => new Date(`${day}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
const placeOf = (row: { branch: string; topic: string | null }) => (row.topic ? `${sentenceCase(row.topic)}, ${row.branch}` : row.branch);
</script>

<template>
  <div class="reviews-page max-w-3xl mx-auto">
    <a :href="withTrack('/', track)" class="text-link text-(length:--type-sm) mb-2">Back to the track</a>
    <h1 class="font-heading text-(length:--type-xl) leading-snug font-bold mb-2">Your reviews</h1>
    <p class="mb-6 text-text-secondary">A review asks about something you studied, just before you forget it. Each right answer moves the next review further away.</p>

    <div v-if="error" class="error-banner mb-4" role="alert">
      <span>Your reviews did not load. Check your connection, then try again.</span>
      <button type="button" class="error-dismiss" @click="load">Try again</button>
    </div>
    <p v-if="!retention && !error" class="reviews-loading text-text-secondary" role="status">Loading your reviews…</p>

    <section v-if="retention && retention.filters.branches.length === 0" class="reviews-empty">
      <p class="mb-4">There is nothing to review yet. Answer a few quiz questions, and what they teach comes back here the next day.</p>
      <AppButton href="/">Take a quiz</AppButton>
    </section>

    <template v-else-if="retention">
      <section v-if="retention.unfinished" class="reviews-unfinished mb-6 p-4 rounded-lg border-2 border-accent bg-surface flex flex-wrap items-center justify-between gap-3">
        <p>You have a review with {{ countOf(retention.unfinished.left, 'question') }} left of {{ retention.unfinished.total }}.</p>
        <AppButton :href="practiceHref(retention.unfinished.id, track)">Continue</AppButton>
      </section>

      <div class="reviews-filters grid gap-3 mb-6">
        <SubjectFilter v-model="scope" :filters="retention.filters" />
      </div>

      <section class="reviews-due mb-8 p-4 rounded-lg border border-border bg-surface" aria-labelledby="reviews-due">
        <h2 id="reviews-due" class="font-heading text-(length:--type-lg) font-bold mb-2" aria-live="polite">{{ countOf(retention.due, 'review') }} due now</h2>
        <PracticeStart v-if="retention.due > 0" :host-address="hostAddress" mode="review" :available="retention.due" :scope="scope" :saved-length="retention.sessionLength" :track="track" :is-secondary="retention.unfinished !== null" />
        <p v-else-if="retention.nextReviewAt" class="reviews-next">The next review is on {{ dateTimeText(retention.nextReviewAt) }}.</p>
        <p v-else>Nothing is in review for this subject.</p>
      </section>

      <h2 class="font-heading text-(length:--type-lg) font-bold mb-2">What you remember</h2>
      <dl class="reviews-numbers grid gap-3 mb-4">
        <div v-for="window in retention.windows" :key="window.days" class="reviews-number">
          <dt>Last {{ window.days }} days</dt>
          <dd v-if="window.answered >= retention.enough">{{ shareText(window) }}</dd>
          <dd v-else class="reviews-number__few">Not enough reviews yet ({{ window.answered }} of {{ retention.enough }})</dd>
        </div>
        <div class="reviews-number"><dt>Claims in review</dt><dd>{{ retention.inReview }}</dd></div>
        <div class="reviews-number"><dt>Right five reviews in a row</dt><dd>{{ retention.recalled }}</dd></div>
        <div class="reviews-number"><dt>Missed three times or more</dt><dd>{{ retention.difficult.length }}</dd></div>
      </dl>
      <details class="reviews-formulas mb-8 text-(length:--type-sm)">
        <summary class="cursor-pointer font-semibold py-2">How these numbers are calculated</summary>
        <ul class="mt-2 flex flex-col gap-1 list-disc pl-5">
          <li><strong>Last 7, 30 and 90 days</strong>: the right answers to delayed reviews, as a share of all delayed reviews in that time. A delayed review is a question that you answered in a review after it was due. Your first answer to a claim is not a review. Fewer than {{ retention.enough }} reviews show no share.</li>
          <li><strong>Claims in review</strong>: the claims behind the questions that you answered and that a review can still ask about.</li>
          <li><strong>Right five reviews in a row</strong>: the claims with the last five delayed reviews right.</li>
          <li><strong>Missed three times or more</strong>: the claims with three or more wrong answers, in quizzes, practice and reviews.</li>
          <li><strong>The next seven days</strong>: the reviews that become due on each day. Today includes everything due now.</li>
        </ul>
      </details>

      <h2 class="font-heading text-(length:--type-lg) font-bold mb-2">The next seven days</h2>
      <ol class="reviews-upcoming grid gap-1 mb-8 text-(length:--type-sm) max-w-sm">
        <li v-for="(day, index) in retention.upcoming" :key="day.day" class="flex justify-between gap-4 py-1 border-b border-border tabular-nums">
          <span>{{ index === 0 ? 'Today' : dayText(day.day) }}</span><span>{{ countOf(day.count, 'review') }}</span>
        </li>
      </ol>

      <template v-if="retention.topics.length > 0">
        <h2 class="font-heading text-(length:--type-lg) font-bold mb-2">By topic</h2>
        <ul class="reviews-topics flex flex-col gap-1 mb-8 text-(length:--type-sm)">
          <li v-for="topic in retention.topics" :key="placeOf(topic)" class="flex flex-wrap justify-between gap-x-4 py-1 border-b border-border tabular-nums">
            <span>{{ placeOf(topic) }}</span>
            <span>{{ topic.answered >= retention.enough ? shareText(topic) : `Not enough reviews yet (${topic.answered} of ${retention.enough})` }}</span>
          </li>
        </ul>
      </template>

      <template v-if="retention.difficult.length > 0">
        <h2 class="font-heading text-(length:--type-lg) font-bold mb-2">The claims you miss most</h2>
        <ul class="reviews-difficult flex flex-col gap-3 mb-8 text-(length:--type-sm)">
          <li v-for="claim in retention.difficult" :key="`${claim.branch} ${claim.claim}`">
            <p>{{ claim.claim }}</p>
            <p class="text-text-secondary">{{ placeOf(claim) }} · Missed {{ claim.misses }} times</p>
          </li>
        </ul>
      </template>

      <template v-if="retention.history.length > 0">
        <h2 class="font-heading text-(length:--type-lg) font-bold mb-2">Reviews you did</h2>
        <ol class="reviews-history flex flex-col gap-1 text-(length:--type-sm)">
          <li v-for="session in retention.history" :key="session.id" class="flex flex-wrap gap-x-3 tabular-nums">
            <span class="text-text-secondary">{{ dateTimeText(session.at) }}</span>
            <span>{{ shareText(session) }} right</span>
          </li>
        </ol>
      </template>
    </template>
  </div>
</template>

<style scoped>
.reviews-filters {
  grid-template-columns: repeat(auto-fit, minmax(min(9rem, 100%), 1fr));
}

.reviews-numbers {
  grid-template-columns: repeat(auto-fit, minmax(min(9rem, 100%), 1fr));
}

.reviews-number {
  padding: 12px 14px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--corner-md);
}

.reviews-number dt {
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
}

.reviews-number dd {
  font-size: var(--type-lg);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.reviews-number .reviews-number__few {
  font-size: var(--type-sm);
  font-weight: 400;
}
</style>
