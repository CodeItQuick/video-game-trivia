<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import AppButton from '../../components/AppButton.vue';
import QuestionReview from '../../components/QuestionReview.vue';
import PracticeStart from './PracticeStart.vue';
import SubjectFilter from './SubjectFilter.vue';
import { useLessonIndex } from './lesson-index';
import { withTrack } from '../../lesson-link';
import { SITE_TITLE, pageTitle } from '../../page-title';
import { dateText, sentenceCase } from '../../progress';
import {
  STATUS_WORDS, countOf, isOpenStatus, practiceHref, useFreshOnReturn, useLearningApi,
  type MistakeRow, type MistakesResponse, type PracticeScope,
} from '../../learning';

/**
QUIZ-1171 to QUIZ-1177. Every question this player got wrong, why, and the
practice that corrects it.
*/
const properties = defineProps<{ hostAddress: string }>();

const api = useLearningApi(properties.hostAddress);
const lessonIndex = useLessonIndex(properties.hostAddress);

// QUIZ-1172. The address holds the filters, so Back and a reload keep them.
const FILTERS = ['track', 'type', 'topic', 'status', 'sort', 'q'] as const;
type Filters = Partial<Record<(typeof FILTERS)[number], string>>;
const linked = new URLSearchParams(globalThis.location.search);
const filters = ref<Filters>(Object.fromEntries(FILTERS.map(name => [name, linked.get(name) || undefined])));

// The track that the player came from, for the way back. It is not a filter.
const from = linked.get('from') || undefined;
const trackBack = computed(() => from ?? filters.value.track);

const page = ref<MistakesResponse>();
const mistakes = ref<MistakeRow[]>([]);
const loading = ref(true);
const isAdding = ref(false);
const error = ref(false);
const failedOffset = ref(0);

// The number of the last request, so a slow answer to an old filter is dropped.
const lastRequest = ref(0);
const load = async (offset = 0) => {
  lastRequest.value += 1;
  const request = lastRequest.value;
  error.value = false;
  isAdding.value = offset > 0;
  try {
    const answer = await api.get<MistakesResponse>('/api/mistakes', { ...filters.value, offset: offset ? String(offset) : undefined });
    if (request !== lastRequest.value) {return;}
    page.value = answer;
    mistakes.value = offset > 0 ? [...mistakes.value, ...answer.mistakes] : answer.mistakes;
  } catch {
    if (request !== lastRequest.value) {return;}
    error.value = true;
    failedOffset.value = offset;
  }
  loading.value = false;
  isAdding.value = false;
};

// The button stays enabled, because a disabled one drops the keyboard focus.
const showMore = () => {
  if (!isAdding.value) {void load(mistakes.value.length);}
};

const isFiltered = computed(() => FILTERS.some(name => name !== 'sort' && filters.value[name]));

watch(filters, () => {
  const query = new URLSearchParams();
  for (const name of FILTERS) {
    const value = filters.value[name];
    if (value) {query.set(name, value);}
  }
  if (from) {query.set('from', from);}
  const rest = query.toString();
  globalThis.history.replaceState(globalThis.history.state, '', rest ? `?mistakes&${rest}` : '?mistakes');
  void load();
});

const scope = computed<PracticeScope>({
  get: () => ({ track: filters.value.track, type: filters.value.type, topic: filters.value.topic }),
  set: chosen => { filters.value = { ...filters.value, track: chosen.track, type: chosen.type, topic: chosen.topic }; },
});
const choose = (name: 'status' | 'sort' | 'q', event: Event) => {
  const { value } = event.target as HTMLInputElement | HTMLSelectElement;
  filters.value = { ...filters.value, [name]: value.trim() || undefined };
};
const clearFilters = () => {
  filters.value = {};
};

// A session is drawn from a subject. A search or a status narrows the list only.
const isListNarrowed = computed(() => Boolean(filters.value.q) || (filters.value.status !== undefined && filters.value.status !== 'open'));

const STATUS_FILTERS = [
  { id: 'open', label: 'Open (not corrected or wrong again)' },
  { id: 'unresolved', label: STATUS_WORDS.unresolved },
  { id: 'reopened', label: STATUS_WORDS.reopened },
  { id: 'corrected', label: STATUS_WORDS.corrected },
  { id: 'retained', label: STATUS_WORDS.retained },
];

const changeText = (change: MistakeRow['changes'][number]) =>
  `${change.status === 'unresolved' ? 'Answered wrong' : STATUS_WORDS[change.status]} on ${dateText(change.at)}`;

useFreshOnReturn(() => load());
onMounted(() => {
  document.title = pageTitle('Your mistakes');
  void load();
});
onUnmounted(() => {
  document.title = SITE_TITLE;
});
</script>

<template>
  <div class="mistakes-page max-w-3xl mx-auto">
    <a v-if="from" :href="withTrack('/', from)" class="mistakes-back text-link text-(length:--type-sm) mb-2">Back to the track</a>
    <h1 class="font-heading text-(length:--type-xl) leading-snug font-bold mb-2">Your mistakes</h1>
    <p class="mb-6 text-text-secondary">Every quiz question that you answered wrong, with the reason. Practice does not change a quiz score.</p>

    <p v-if="loading" class="mistakes-loading text-text-secondary" role="status">Loading your mistakes…</p>

    <div v-else-if="error && !page" class="error-banner" role="alert">
      <span>Your mistakes did not load. Check your connection, then try again.</span>
      <button type="button" class="error-dismiss" @click="load()">Try again</button>
    </div>

    <section v-else-if="page && page.totals.all === 0" class="mistakes-empty">
      <p class="mb-4">You have no mistakes yet. When you answer a quiz question wrong, it is kept here, so you can read why and practice it.</p>
      <AppButton href="/">Take a quiz</AppButton>
    </section>

    <template v-else-if="page">
      <dl class="mistakes-totals grid grid-cols-3 gap-3 mb-6">
        <div class="mistakes-total"><dt>Open</dt><dd>{{ page.totals.unresolved }}</dd></div>
        <div class="mistakes-total"><dt>Corrected</dt><dd>{{ page.totals.corrected }}</dd></div>
        <div class="mistakes-total"><dt>Remembered later</dt><dd>{{ page.totals.retained }}</dd></div>
      </dl>

      <section v-if="page.unfinished" class="mistakes-unfinished mb-6 p-4 rounded-lg border-2 border-accent bg-surface flex flex-wrap items-center justify-between gap-3">
        <p>You have a practice session with {{ countOf(page.unfinished.left, 'question') }} left of {{ page.unfinished.total }}.</p>
        <AppButton :href="practiceHref(page.unfinished.id, trackBack)">Continue</AppButton>
      </section>

      <section aria-labelledby="mistakes-filters" class="mb-6">
        <h2 id="mistakes-filters" class="sr-only">Filter the list</h2>
        <div class="mistakes-filters grid gap-3">
          <SubjectFilter v-model="scope" :filters="page.filters" />
          <label class="mistakes-filter">
            Status
            <select id="mistakes-status" :value="filters.status ?? ''" @change="choose('status', $event)">
              <option value="">Every status</option>
              <option v-for="status in STATUS_FILTERS" :key="status.id" :value="status.id">{{ status.label }}</option>
            </select>
          </label>
          <label class="mistakes-filter">
            Sort
            <select id="mistakes-sort" :value="filters.sort ?? ''" @change="choose('sort', $event)">
              <option value="">Newest first</option>
              <option value="frequent">Wrong most often</option>
            </select>
          </label>
          <label class="mistakes-filter">
            Search the questions
            <input id="mistakes-search" type="search" :value="filters.q ?? ''" @change="choose('q', $event)">
          </label>
        </div>
      </section>

      <div v-if="error" class="error-banner mb-4" role="alert">
        <span>The list did not load. Check your connection, then try again.</span>
        <button type="button" class="error-dismiss" @click="load(failedOffset)">Try again</button>
      </div>

      <section v-if="page.practicable > 0" class="mistakes-practice mb-8 p-4 rounded-lg border border-border bg-surface" aria-labelledby="mistakes-practice">
        <h2 id="mistakes-practice" class="font-heading text-(length:--type-lg) font-bold mb-2">Practice them</h2>
        <p v-if="isListNarrowed" class="text-(length:--type-sm) text-text-secondary">To practice, clear the search and set the status to every status. A role, a subject or a topic can stay.</p>
        <PracticeStart v-else :host-address="hostAddress" mode="practice" :available="page.practicable" :scope="scope" :saved-length="page.sessionLength" :track="trackBack" :is-secondary="page.unfinished !== null" />
      </section>

      <h2 class="mistakes-found font-heading text-(length:--type-lg) font-bold mb-2" aria-live="polite">{{ countOf(page.found, 'question') }}</h2>
      <div v-if="page.found === 0" class="mistakes-none">
        <p class="mb-3">No mistake matches these filters.</p>
        <AppButton v-if="isFiltered" variant="secondary" @click="clearFilters">Clear the filters</AppButton>
      </div>

      <ul class="flex flex-col gap-2">
        <li v-for="mistake in mistakes" :key="`${mistake.questionerType} ${mistake.questionKey}`" class="mistake">
          <details class="rounded-lg border border-border bg-surface">
            <summary class="mistake__summary cursor-pointer p-4">
              <span class="mistake__question font-semibold">{{ mistake.review.questionText }}</span>
              <span class="mistake__facts block mt-1 text-(length:--type-sm) text-text-secondary tabular-nums">
                <span class="mistake__status" :class="isOpenStatus(mistake.status) ? 'text-incorrect' : 'text-correct'">{{ STATUS_WORDS[mistake.status] }}</span>
                · {{ mistake.topic ? `${sentenceCase(mistake.topic)}, ${mistake.branch}` : mistake.branch }}
                · {{ mistake.wrongCount === 1 ? 'Wrong once' : `Wrong ${mistake.wrongCount} times` }}, last on {{ dateText(mistake.lastWrongAt) }}
              </span>
            </summary>
            <div class="px-4 pb-4">
              <p v-if="!mistake.isAnswerKnown" class="mistake__unknown mb-2 text-(length:--type-sm)">The answer that you chose was not recorded then.</p>
              <QuestionReview :review="mistake.review" :lesson-index="lessonIndex" :host-address="hostAddress" why-after-answers />
              <p v-if="mistake.correctedBy" class="mistake__corrected-by mb-2 text-(length:--type-sm)">Corrected by a different question on the same claim: “{{ mistake.correctedBy }}”</p>
              <ol class="mistake__changes text-(length:--type-sm) text-text-secondary">
                <li v-for="change in mistake.changes" :key="`${change.at} ${change.status}`">{{ changeText(change) }}</li>
              </ol>
            </div>
          </details>
        </li>
      </ul>
      <AppButton v-if="mistakes.length < page.found" class="mistakes-more mt-4" variant="secondary" @click="showMore">
        {{ isAdding ? 'Loading…' : `Show more (${page.found - mistakes.length} left)` }}
      </AppButton>
    </template>
  </div>
</template>

<style scoped>
.mistakes-filters {
  grid-template-columns: repeat(auto-fit, minmax(min(9rem, 100%), 1fr));
}

.mistakes-filter {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  font-size: var(--type-sm);
}

.mistakes-filter select,
.mistakes-filter input {
  width: 100%;
  min-height: 44px;
  padding: 0 12px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border-control);
  border-radius: var(--corner-md);
}

.mistakes-total {
  padding: 12px 14px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--corner-md);
}

.mistakes-total dt {
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
}

.mistakes-total dd {
  font-size: var(--type-lg);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
</style>
