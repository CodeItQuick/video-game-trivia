<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import AppButton from '../../components/AppButton.vue';
import QuizStatus from '../../components/QuizStatus.vue';
import AnswerAccuracy from '../learning/AnswerAccuracy.vue';
import TopicStatus from '../../components/TopicStatus.vue';
import { playerId } from '../../player-identity';
import { useAuthSession } from '../../auth-session';
import { SITE_TITLE, pageTitle } from '../../page-title';
import { withTrack } from '../../lesson-link';
import {
  branchActivity,
  branchMeasures,
  dateTimeText,
  firstUnpassedTopic,
  roleCounts,
  scoreText,
  sentenceCase,
  topicState,
  triesText,
  type ProgressBranch,
  type QuizSummary,
} from '../../progress';

/**
E79 to E81. One branch's progress on one page: what is next, where it is
saved, the measures apart, how each is calculated, each topic, the saved
activity and the role counts. Opened from the chapter at `?progress=<area>`.
*/
const properties = defineProps<{
  hostAddress: string;
  area: string;
  trackId?: string;
}>();

type Lesson = { id: string; title: string; minutes: number; group: string | null };
type Listing = { lessons: Lesson[]; branchId: string | null; trackId: string | null };
type Track = { id: string; label: string; branches: ProgressBranch[]; roleTest?: QuizSummary | null };

const session = useAuthSession();
const listing = ref<Listing>();
const roleTrack = ref<Track>();
const loading = ref(true);
const error = ref<string>();

const getJson = async <T,>(url: string): Promise<T> => {
  const token = await session.token();
  const authorization = token ? [{ headers: { Authorization: `Bearer ${token}` } }] : [];
  const response = await fetch(url, ...authorization);
  if (!response.ok) {
    const message = `Server error: ${response.status}`;
    throw new Error(message);
  }
  return response.json();
};

const load = async () => {
  loading.value = true;
  error.value = undefined;
  try {
    const player = playerId();
    const encodedArea = encodeURIComponent(properties.area);
    const lessonsUrl = withTrack(`${properties.hostAddress}/api/lessons?area=${encodedArea}&player_id=${player}`, properties.trackId);
    listing.value = await getJson<Listing>(lessonsUrl);
    const trackId = listing.value.trackId;
    if (trackId) {
      const encodedTrack = encodeURIComponent(trackId);
      roleTrack.value = await getJson<Track>(`${properties.hostAddress}/api/track?track=${encodedTrack}&player_id=${player}`);
    }
  } catch {
    error.value = 'Your progress did not load. Check your connection, then try again.';
  } finally {
    loading.value = false;
  }
};

const branch = computed(() => roleTrack.value?.branches.find(candidate => candidate.id === listing.value?.branchId));
const measures = computed(() => (branch.value ? branchMeasures(branch.value) : undefined));
const activity = computed(() => (branch.value ? branchActivity(branch.value) : []));
const role = computed(() => (roleTrack.value ? roleCounts(roleTrack.value.branches) : undefined));

onMounted(async () => {
  await load();
  if (branch.value) {document.title = pageTitle(`${branch.value.label} progress`);}
});

onUnmounted(() => {
  document.title = SITE_TITLE;
});

const chapterHref = computed(() => withTrack(`?lessons=${encodeURIComponent(properties.area)}`, properties.trackId));
const trackHref = computed(() => withTrack('/', roleTrack.value?.id));
const topicHref = (title: string) => `${chapterHref.value}#${encodeURIComponent(title)}`;
const lessonHref = (id: string) => withTrack(`?lesson=${id}`, properties.trackId);


/**
QUIZ-1138. The first lesson not complete, with its topic and minutes. With
every lesson complete, the first topic quiz not passed.
*/
const nextUp = computed(() => {
  const next = branch.value?.nextLesson;
  if (next) {
    const minutes = listing.value?.lessons.find(lesson => lesson.id === next.id)?.minutes;
    return { kind: 'lesson' as const, title: next.title, topic: next.topic, minutes, href: lessonHref(next.id) };
  }
  const topic = branch.value ? firstUnpassedTopic(branch.value) : undefined;
  return topic && { kind: 'quiz' as const, title: `Topic quiz: ${sentenceCase(topic.title)}`, topic: topic.title, minutes: undefined, href: topicHref(topic.title) };
});

const countText = (count: { done: number; total: number }) => `${count.done}/${count.total}`;

/**
QUIZ-1136. One name for a topic's lesson bars, so a screen reader reads the group once.
*/
const barsName = (lessons: { completed: boolean }[]) => {
  const done = lessons.filter(lesson => lesson.completed).length;
  return `${done} of ${lessons.length} lessons completed`;
};
</script>

<template>
  <div class="progress-page max-w-3xl mx-auto">
    <p v-if="loading" class="progress-loading text-text-secondary">Loading your progress…</p>

    <div v-else-if="error" class="error-banner" role="alert">
      <span>{{ error }}</span>
      <button type="button" class="error-dismiss" @click="load">Try again</button>
    </div>

    <!-- QUIZ-1126. An unknown area says so, as the chapter does. -->
    <section v-else-if="!branch || !measures" class="progress-empty">
      <p class="mb-4">No lessons yet</p>
      <a href="/" class="text-accent underline">Go to the start</a>
    </section>

    <template v-else>
      <a :href="chapterHref" class="progress-back text-accent underline inline-block text-(length:--type-sm) mb-2">Back to the lessons</a>
      <h1 class="font-heading text-(length:--type-xl) leading-snug font-bold mb-4">{{ branch.label }}: your progress</h1>

      <!-- QUIZ-1138. The next activity leads the page. -->
      <section v-if="nextUp" class="progress-next mb-4 p-4 rounded border-2 border-accent bg-surface flex flex-wrap items-center justify-between gap-3" aria-labelledby="progress-next-heading">
        <div>
          <h2 id="progress-next-heading" class="text-(length:--type-xs) font-semibold uppercase tracking-wide text-accent-text">Next up</h2>
          <p class="progress-next__title font-semibold">{{ nextUp.title }}</p>
          <p class="progress-next__detail text-(length:--type-sm) text-text-secondary">
            <template v-if="nextUp.kind === 'lesson' && nextUp.topic">{{ sentenceCase(nextUp.topic) }}</template>
            <template v-if="nextUp.minutes"> · {{ nextUp.minutes }} min</template>
            <template v-if="nextUp.kind === 'quiz'">Every lesson is complete. Pass this quiz at 7 of 10 to complete the topic.</template>
          </p>
        </div>
        <AppButton :href="nextUp.href" class="progress-next__continue">Continue →</AppButton>
      </section>

      <!-- QUIZ-1130. Where the progress is kept. No sync time: nothing records one. -->
      <p class="progress-saved text-(length:--type-sm) text-text-secondary mb-6">
        <template v-if="session.isAuthenticated.value">Saved to your account</template>
        <template v-else>Saved on this device. <button type="button" class="progress-saved__login text-accent-text underline" @click="session.logIn()">Log in</button> to keep it on every device.</template>
      </p>

      <!-- QUIZ-1122. Each measure apart, with a label that says what it counts. -->
      <h2 class="font-heading text-(length:--type-lg) font-bold mb-2">This branch</h2>
      <dl class="progress-measures grid gap-3 mb-4">
        <div class="progress-measure">
          <dt>Lessons completed</dt>
          <dd class="progress-measure__value">{{ countText(measures.lessons) }}</dd>
        </div>
        <div class="progress-measure">
          <dt>Topic quizzes taken</dt>
          <dd class="progress-measure__value">{{ countText(measures.topicQuizzes) }}</dd>
        </div>
        <div class="progress-measure">
          <dt>Average latest topic score</dt>
          <dd class="progress-measure__value">{{ measures.averageLatest === null ? '—' : `${measures.averageLatest}%` }}</dd>
        </div>
        <div class="progress-measure">
          <dt>Topics complete</dt>
          <dd class="progress-measure__value">{{ countText(measures.topicsComplete) }}</dd>
        </div>
        <div class="progress-measure">
          <dt>Whole-branch quiz</dt>
          <dd class="progress-measure__value">{{ measures.branchQuiz ? scoreText(measures.branchQuiz.latest) : 'Not attempted' }}</dd>
        </div>
      </dl>

      <!-- QUIZ-1128. One line for each number on the page. -->
      <details class="progress-formulas mb-8 text-(length:--type-sm)" open>
        <summary class="cursor-pointer font-semibold">How these numbers are calculated</summary>
        <ul class="mt-2 flex flex-col gap-1 list-disc pl-5">
          <li><strong>Lessons completed</strong>: the lessons of this branch that you read to the last step.</li>
          <li><strong>Topic quizzes taken</strong>: the topics whose quiz you finished at least once, at any score. A retake does not add one.</li>
          <li><strong>Average latest topic score</strong>: the mean of the latest score of each topic quiz you took. A topic you never quizzed is left out.</li>
          <li><strong>Topics complete</strong>: the topics with every lesson complete and a pass at 7 of 10 or better. The best score counts.</li>
          <li><strong>Whole-branch quiz</strong>: your latest score on the quiz over the whole branch.</li>
          <li><strong>Role counts</strong>: the same counts added up over every branch of the role. A branch is complete when every topic is complete and you took its whole-branch quiz.</li>
          <li>A lesson never changes a score, and a quiz never marks a lesson complete.</li>
        </ul>
      </details>

      <!-- QUIZ-1127. One row a topic. QUIZ-1139: one card a topic on a phone. -->
      <h2 class="font-heading text-(length:--type-lg) font-bold mb-2">Topics</h2>
      <!-- QUIZ-1139. The roles are explicit, because Safari drops the table
           semantics of the display: block that the phone layout sets. -->
      <table class="progress-topics w-full mb-8 text-(length:--type-sm)" role="table">
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">Topic</th>
            <th scope="col" role="columnheader">Lessons</th>
            <th scope="col" role="columnheader">Quiz</th>
            <th scope="col" role="columnheader">Latest</th>
            <th scope="col" role="columnheader">Best</th>
            <th scope="col" role="columnheader">Status</th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          <tr v-for="topic in branch.topics ?? []" :key="topic.title" class="progress-topic" role="row">
            <th scope="row" class="progress-topic__name" role="rowheader">
              <!-- QUIZ-1136. The name only: each cell of the row says its own fact once. -->
              <a :href="topicHref(topic.title)">{{ sentenceCase(topic.title) }}</a>
            </th>
            <td data-label="Lessons" class="progress-topic__lessons" role="cell">
              <span v-if="(topic.lessons ?? []).length > 0" class="progress-topic__bars" role="img" :aria-label="barsName(topic.lessons ?? [])">
                <span v-for="lesson in topic.lessons" :key="lesson.id" class="progress-topic__bar" :class="{ 'progress-topic__bar--done': lesson.completed }" />
              </span>
              <span class="progress-topic__count" aria-hidden="true">{{ topic.lessonsCompleted }}/{{ topic.lessonCount }}</span>
            </td>
            <td data-label="Quiz" class="progress-topic__quiz" role="cell">
              <QuizStatus :summary="topic.quiz" :taken="topic.taken" :label="`Topic quiz on ${sentenceCase(topic.title)}`" :compact="true" />
            </td>
            <td data-label="Latest" class="progress-topic__latest" role="cell">{{ topic.quiz ? scoreText(topic.quiz.latest) : '—' }}</td>
            <td data-label="Best" class="progress-topic__best" role="cell">{{ topic.quiz ? `${scoreText(topic.quiz.best)} · ${triesText(topic.quiz.attempts)}` : '—' }}</td>
            <td data-label="Status" class="progress-topic__status" role="cell"><TopicStatus :state="topicState(topic)" /></td>
          </tr>
        </tbody>
      </table>

      <!-- QUIZ-1188, QUIZ-1192. How the answers went, apart from what is complete. -->
      <AnswerAccuracy
        v-if="branch.questionerType && roleTrack"
        :host-address="hostAddress"
        :track-id="roleTrack.id"
        :questioner-type="branch.questionerType"
        :topics="(branch.topics ?? []).map(topic => ({ title: topic.title, href: topicHref(topic.title) }))"
      />

      <!-- QUIZ-1132. What the server holds, newest first. -->
      <h2 class="font-heading text-(length:--type-lg) font-bold mb-2">Saved activity</h2>
      <p v-if="activity.length === 0" class="progress-activity-empty text-(length:--type-sm) text-text-secondary mb-8">Nothing saved yet. Complete a lesson or take a quiz.</p>
      <ol v-else class="progress-activity flex flex-col gap-1 mb-8 text-(length:--type-sm)">
        <li v-for="(entry, index) in activity" :key="`${entry.at}-${index}`" class="progress-activity__row flex flex-wrap gap-x-3 tabular-nums">
          <span class="text-text-secondary">{{ dateTimeText(entry.at) }}</span>
          <span>{{ entry.kind === 'lesson' ? `Completed ${entry.title}` : entry.title }}</span>
          <span v-if="entry.score" class="font-semibold">{{ scoreText(entry.score) }}</span>
        </li>
      </ol>

      <!-- QUIZ-1123. The same four counts as the track header. -->
      <h2 class="font-heading text-(length:--type-lg) font-bold mb-2">The whole role</h2>
      <dl v-if="role" class="progress-role progress-measures grid gap-3 mb-2">
        <div class="progress-measure"><dt>Lessons completed</dt><dd class="progress-measure__value">{{ countText(role.lessons) }}</dd></div>
        <div class="progress-measure"><dt>Topics complete</dt><dd class="progress-measure__value">{{ countText(role.topics) }}</dd></div>
        <div class="progress-measure"><dt>Quizzes taken</dt><dd class="progress-measure__value">{{ countText(role.quizzes) }}</dd></div>
        <div class="progress-measure"><dt>Branches complete</dt><dd class="progress-measure__value">{{ countText(role.branches) }}</dd></div>
      </dl>
      <a :href="trackHref" class="progress-track-link text-accent underline text-(length:--type-sm)">See the whole track</a>
    </template>
  </div>
</template>

<style scoped>
.progress-measures {
  grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
}

.progress-measure {
  padding: 12px 14px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--corner-md, 8px);
}

.progress-measure dt {
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
}

.progress-measure__value {
  font-size: var(--type-lg);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.progress-topics th,
.progress-topics td {
  padding: 8px;
  text-align: left;
  vertical-align: top;
  border-bottom: 1px solid var(--color-border);
}

.progress-topics thead th {
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  font-weight: 600;
}

.progress-topic__name a {
  color: var(--color-text-primary);
  font-weight: 600;
}

.progress-topic__latest,
.progress-topic__best,
.progress-topic__count {
  font-variant-numeric: tabular-nums;
}

.progress-topic__bars {
  display: flex;
  gap: 3px;
  min-width: 5rem;
  margin-bottom: 4px;
}

.progress-topic__bar {
  flex: 1;
  height: 8px;
  border-radius: 2px;
  background-color: var(--color-border);
}

.progress-topic__bar--done {
  background-color: var(--color-accent);
}

/* QUIZ-1139. On a phone each topic is a card, and each cell says what it is. */
@media (max-width: 640px) {
  .progress-measures {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .progress-topics thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }

  .progress-topics,
  .progress-topics tbody,
  .progress-topics tr,
  .progress-topics th,
  .progress-topics td {
    display: block;
  }

  /* Two columns a card: the name and the bars across, the four cells under them. */
  .progress-topics .progress-topic {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 12px;
  }

  .progress-topic__name,
  .progress-topic__lessons {
    grid-column: 1 / -1;
  }

  .progress-topic {
    margin-bottom: 12px;
    padding: 12px;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--corner-md, 8px);
  }

  .progress-topics .progress-topic th,
  .progress-topics .progress-topic td {
    border-bottom: none;
    padding: 4px 0;
  }

  .progress-topic td[data-label]::before {
    content: attr(data-label);
    display: block;
    font-size: var(--type-xs);
    color: var(--color-text-secondary);
  }
}
</style>
