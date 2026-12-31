<script setup lang="ts">
/**
QUIZ-1396. One subject of the track, open: what it covers, its topics, and the
one filled button of the page.
*/
import { computed } from 'vue';
import AppButton from '../../components/AppButton.vue';
import SubjectCover from '../../components/SubjectCover.vue';
import { withTrack } from '../../lesson-link';
import { scoreText, sentenceCase, subjectStatus, topicNote, topicSpoken } from '../../progress';
import { branchQuizLabel, chapterHref, measures, topicHref, type TrackBranch } from './track-branch';

const { branch, trackId, isNextStep, parents, starting } = defineProps<{
  branch: TrackBranch;
  trackId?: string;
  isNextStep: boolean;
  /**
  The names of the subjects that this one builds on. QUIZ-146.
  */
  parents: string[];
  /**
  What is starting on the page, if anything.
  */
  starting?: string;
}>();

const emit = defineEmits<{ startQuiz: [] }>();

const quizLabel = computed(() => branchQuizLabel(branch, starting));
// A half-read lesson opens where the player left it, so the link names no step.
const nextLessonHref = computed(() => withTrack(`?lesson=${branch.nextLesson?.id}`, trackId));
</script>

<template>
  <section
    id="featured"
    class="featured"
    aria-labelledby="featured-heading"
  >
    <SubjectCover
      class="featured__cover"
      :subject="branch.id"
    />
    <div class="featured__details">
      <p class="featured__status">
        {{ isNextStep ? 'Next step · ' : '' }}{{ subjectStatus(branch) }}
      </p>
      <h2
        id="featured-heading"
        tabindex="-1"
        class="featured__title"
      >
        <a
          class="featured__chapter"
          :href="chapterHref(branch, trackId)"
        >{{ branch.label }}</a>
      </h2>
      <p
        v-if="measures(branch)"
        class="featured__measures"
      >
        {{ measures(branch) }}
      </p>
      <p
        v-if="parents.length > 0"
        class="featured__after"
      >
        After {{ parents.join(' and ') }}
      </p>
      <!-- QUIZ-953. Said in words, so the lock is not an icon alone. -->
      <p
        v-if="branch.locked"
        class="featured__locked"
      >
        Subscribers only
      </p>

      <ul
        v-if="branch.topics?.length"
        class="featured__topics"
      >
        <li
          v-for="topic in branch.topics"
          :key="topic.title"
        >
          <a
            class="featured__topic"
            :href="topicHref(branch, topic, trackId)"
            :aria-label="topicSpoken(sentenceCase(topic.title), topic)"
          >
            <span>{{ sentenceCase(topic.title) }}</span>
            <span
              class="featured__topic-note"
              aria-hidden="true"
            >{{ topicNote(topic) }}</span>
          </a>
        </li>
      </ul>

      <div
        v-if="branch.nextLesson"
        class="featured__action"
      >
        <AppButton
          class="featured__go"
          :href="nextLessonHref"
        >
          {{ branch.lessonsCompleted > 0 ? 'Continue' : 'Start' }}
        </AppButton>
        <p class="featured__next-lesson">
          Next: {{ branch.nextLesson.title }}
        </p>
      </div>
      <!-- With no lesson left, the quiz takes the filled button. -->
      <div
        v-if="branch.questionerType"
        class="featured__action"
      >
        <AppButton
          class="featured__quiz"
          :class="{ featured__go: !branch.nextLesson }"
          :variant="branch.nextLesson ? 'text' : 'primary'"
          :aria-label="`${quizLabel}: ${branch.label}`"
          :disabled="starting !== undefined"
          @click="emit('startQuiz')"
        >
          {{ quizLabel }}
        </AppButton>
        <span
          v-if="branch.branchQuiz"
          class="featured__quiz-score"
        >Latest {{ scoreText(branch.branchQuiz.latest) }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.featured {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  margin-bottom: 32px;
  /* The sticky header does not cover the panel when a card opens it. On a phone
     the header of a logged-in player takes up to four rows. */
  scroll-margin-top: 192px;
  overflow: hidden;
  background-color: var(--color-surface);
  border-radius: var(--corner-xl);
  font-family: var(--font-body);
}

.featured__cover {
  aspect-ratio: 4 / 3;
}

.featured__details {
  padding: 24px;
}

.featured__status,
.featured__measures,
.featured__after,
.featured__locked,
.featured__next-lesson,
.featured__quiz-score {
  color: var(--color-text-secondary);
}

.featured__title {
  margin: 4px 0 8px;
  font-family: var(--font-heading);
  font-size: 2.125rem;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.025em;
}

.featured__chapter,
.featured__topic {
  color: inherit;
  text-decoration: none;
}

.featured__chapter:hover,
.featured__topic:hover {
  text-decoration: underline;
}

.featured__title:focus-visible,
.featured__chapter:focus-visible,
.featured__topic:focus-visible {
  outline: 3px solid var(--color-accent-hover);
  outline-offset: 3px;
}

.featured__after,
.featured__locked {
  margin-top: 8px;
}

/* Two columns when there is room for two, and never three. */
.featured__topics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(max(210px, 40%), 1fr));
  column-gap: 28px;
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
}

.featured__topic {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 54px;
  height: 100%;
  border-top: 1px solid var(--color-border);
  line-height: 1.25;
}

.featured__topic-note {
  flex: none;
  color: var(--color-text-secondary);
}

.featured__action {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 22px;
  margin-top: 20px;
}

@media (min-width: 640px) {
  .featured {
    scroll-margin-top: 96px;
  }
}

@media (min-width: 1024px) {
  .featured {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .featured__cover {
    aspect-ratio: auto;
    height: 100%;
  }

  .featured__details {
    padding: 38px;
  }
}
</style>
