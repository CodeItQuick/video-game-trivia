<template>
  <div class="track-page">
    <header class="track-header">
      <h1 class="track-title">{{ track?.label ?? 'Role track' }}</h1>
      <div class="track-title-bar" aria-hidden="true"></div>
      <p class="track-subtitle">
        Every branch of the role, in a recommended order. Each one tests what you know of one subject.
      </p>

      <!-- QUIZ-122. The coverage sits with the score on purpose: a high number
           over two branches of nine is not mastery of the role. -->
      <!-- QUIZ-666. A paragraph, so a screen reader reads the number and its
           label as one statement. -->
      <p v-if="track?.rating" class="track-score">
        <span class="track-score__number">{{ track.rating.score }}</span>
        <span class="track-score__of">/ 100 progress on the role</span>
        <span class="track-score__coverage">
          {{ track.rating.complete }} of {{ track.rating.rateable }} branches complete
        </span>
      </p>
    </header>

    <!-- QUIZ-132. Thirteen branches is thirteen sittings, which nobody plays
         through on a first visit. One sitting crosses the whole role, so it is
         the primary action and every branch below it is the long way round. -->
    <div v-if="!loading && track" class="track-test">
      <button
        type="button"
        id="start-role-test"
        class="track-test__start"
        :class="{ 'track-test__start--secondary': nextStepId }"
        :disabled="starting === ROLE_TEST"
        @click="startRoleTest"
      >
        {{ starting === ROLE_TEST ? 'Starting…' : 'Take the 10-question test' }}
      </button>
      <p class="track-test__note">
        Ten questions drawn from across the role. No account needed.
      </p>
    </div>

    <p v-if="loading" class="track-status">Loading the track…</p>

    <div v-else-if="!track" class="error-banner" role="alert">
      <span>{{ error }}</span>
      <button type="button" class="error-dismiss" @click="load">Try again</button>
    </div>

    <div v-else class="track-body">
      <!-- A sitting that would not start. The track itself loaded, so the
           banner sits above it rather than replacing it. -->
      <div v-if="error" class="error-banner" role="alert">
        <span>{{ error }}</span>
        <button type="button" class="error-dismiss" @click="error = null">Dismiss</button>
      </div>

      <!-- QUIZ-655. One list in the track's recommended order, two cards a
           row, read left to right. The position is the order, so no card
           carries a number. The order is a recommendation and the track is
           still a graph, so the "After ..." text in each card states the real
           edges (QUIZ-146). -->
      <ol class="track-list">
          <li
            v-for="branch in track.branches"
            :key="branch.id"
            class="branch"
            :class="{
              'branch--unbuilt': !branch.built,
              'branch--complete': branch.progress?.complete,
              'branch--next': branch.id === nextStepId,
            }"
            :id="`branch-${branch.id}`"
          >
            <div class="branch__main">
              <h2 class="branch__label">{{ branch.label }}</h2>
              <!-- QUIZ-121. Without it the node is a picture and a number. -->
              <p v-if="measures(branch)" class="branch__measures">{{ measures(branch) }}</p>
              <p v-if="branch.dependsOn.length" class="branch__after">
                After {{ branch.dependsOn.map(labelFor).join(' and ') }}
              </p>
              <span v-if="!branch.built" class="chip chip--unbuilt">No bank yet</span>
              <!-- QUIZ-151. The rung and how far into the branch it is. No
                   correctness rate: on a roadmap card that stops being feedback
                   about a sitting and becomes a label on a person. QUIZ-668. A
                   branch never sat shows no chip: twelve "Not started" chips
                   repeated one fact, and no chip still reads as no zero. -->
              <span
                v-else-if="branch.rating && branch.rating.level > 0"
                class="chip chip--rated"
              >{{ branch.rating.label }} · {{ branch.rating.progress }} / {{ branch.rating.threshold }}</span>
              <!-- QUIZ-152. Complete says so in words. The border alone would
                   leave the state unreadable to anyone who cannot separate it by
                   colour, and a player who has finished a branch is exactly who
                   wants to see it at a glance. -->
              <span v-if="branch.progress?.complete" class="chip chip--complete">✓ Complete</span>
              <!-- QUIZ-656. Said in words, so the accent is not the message. -->
              <span v-if="branch.id === nextStepId" class="chip chip--next">Next step</span>

              <!-- Lessons first, then the quiz: a player reads before a sitting. -->
              <div class="branch__actions">
                <!-- QUIZ-540. The area is the branch id with '_' for '-'. -->
                <a
                  v-if="branch.lessonCount > 0"
                  :id="`lessons-branch-${branch.id}`"
                  class="branch__lessons"
                  :href="`?lessons=${branch.id.replace(/-/g, '_')}`"
                >{{ lessonsLabel(branch) }}</a>
                <!-- QUIZ-120. Without this the track is a page a player reads and
                     then leaves, and the tier it shows changes somewhere else. -->
                <button
                  v-if="branch.built"
                  type="button"
                  class="branch__start"
                  :id="`start-branch-${branch.id}`"
                  :disabled="starting === branch.id"
                  @click="start(branch)"
                >
                  {{ starting === branch.id ? 'Starting…' : startLabel(branch) }}
                </button>
              </div>
            </div>

            <!-- QUIZ-162. A branch is where the subjects actually live, so
                 the picker belongs here. QUIZ-654 closed it under the start
                 button, because a full sitting needs no topics. QUIZ-664 moved
                 it out of .branch__main, into the card's second grid row. -->
            <TopicPicker
              v-if="branch.questionerType && hasTopics(branch)"
              class="branch__topics"
              :picker-id="`branch-${branch.id}`"
              :host-address="hostAddress"
              :questioner-type="branch.questionerType"
              :model-value="picked[branch.id] ?? []"
              @update:model-value="value => (picked = { ...picked, [branch.id]: value })"
            />
          </li>
      </ol>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { playerId } from '../../player-identity';
import { startQuiz } from '../../start-quiz';
import TopicPicker from '../../components/TopicPicker.vue';
import { useAuthSession } from '../../auth-session';
import { quizRegistry } from '../../quiz-registry/quiz-registry';

const props = defineProps<{
  hostAddress: string;
  trackId?: string;
}>();

const emit = defineEmits<{
  gameCreated: [sessionId: string, questionerType: string, notice?: string];
}>();

interface BranchRating {
  /** 0 is a branch never started. 1 to 4 are Junior through Staff. */
  level: 0 | 1 | 2 | 3 | 4;
  label: string;
  /** The net MMR earned here, floored at zero. QUIZ-150. */
  progress: number;
  /** The progress that completes this branch. QUIZ-151. */
  threshold: number;
}

interface TrackBranch {
  id: string;
  label: string;
  questionerType: string | null;
  dependsOn: string[];
  built: boolean;
  /** How many lessons teach this branch. QUIZ-540. */
  lessonCount: number;
  /** How many of them this player has completed. QUIZ-662. */
  lessonsCompleted: number;
  /** Null on a branch with no bank: there is nothing to have reached. */
  rating: BranchRating | null;
  /** Null on a branch with no bank. QUIZ-150. */
  progress: { progress: number; complete: boolean } | null;
}

interface TrackScore {
  /** Summed progress as a percentage of summed thresholds. QUIZ-152. */
  score: number;
  /** Branches finished. Completion is permanent. QUIZ-152. */
  complete: number;
  rateable: number;
}

interface Track {
  id: string;
  label: string;
  rating: TrackScore;
  branches: TrackBranch[];
}

const session = useAuthSession();

const track = ref<Track | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);

const load = async () => {
  loading.value = true;
  error.value = null;
  try {
    const id = props.trackId ?? 'backend-developer';
    // The same localStorage GUID the lobby sends when it starts a sitting. It is
    // what makes the ratings this player's rather than nobody's. QUIZ-135: a
    // verified token overrides it, so an account's ratings follow it to a
    // second device.
    const token = await session.token();
    const response = await fetch(
      `${props.hostAddress}/api/track?track=${encodeURIComponent(id)}&player_id=${playerId()}`,
      ...(token ? [{ headers: { Authorization: `Bearer ${token}` } }] : []),
    );
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    track.value = await response.json();
    document.title = `${track.value!.label} · ${SITE_TITLE}`;
  } catch {
    error.value = 'Failed to load the track.';
  } finally {
    loading.value = false;
  }
};

onMounted(load);

/**
 * QUIZ-671. The title in `index.html`. A track names itself in the tab, so two
 * open tracks differ there, and every other screen gets the plain title back.
 */
const SITE_TITLE = 'Developer Quizzes';
onUnmounted(() => {
  document.title = SITE_TITLE;
});

const labelFor = (id: string): string =>
  track.value?.branches.find(branch => branch.id === id)?.label ?? id;

const definitionFor = (branch: TrackBranch) =>
  quizRegistry.find(quiz => quiz.questionerType === branch.questionerType);

/** What this branch's quiz measures, from the registry. Empty on an unbuilt branch. */
const measures = (branch: TrackBranch): string => definitionFor(branch)?.description ?? '';

/**
 * QUIZ-159. Only a bank grouped into categories offers a picker, and the
 * registry is where that is recorded, so a branch card and a lobby card agree
 * without asking the server which banks are converted.
 */
const hasTopics = (branch: TrackBranch): boolean =>
  branch.questionerType !== null && definitionFor(branch)?.topicsPickable === true;

const starting = ref<string | null>(null);

/** QUIZ-662. The count appears once there is one, so a new player sees a plain link. */
const lessonsLabel = (branch: TrackBranch): string =>
  branch.lessonsCompleted > 0 ? `Lessons · ${branch.lessonsCompleted} of ${branch.lessonCount} completed` : 'Lessons';

/** A branch already sat invites the player back to climb, not to begin again. */
/**
 * QUIZ-656. The first built branch, in the track's order, that is not complete.
 * Undefined until the player has a rung anywhere, because before that the role
 * test is the way in and keeps the one full accent on the page.
 */
const nextStepId = computed<string | undefined>(() => {
  const branches = track.value?.branches ?? [];
  if (!branches.some(branch => (branch.rating?.level ?? 0) > 0)) return undefined;
  return branches.find(branch => branch.built && !branch.progress?.complete)?.id;
});

const startLabel = (branch: TrackBranch): string =>
  (branch.rating?.level ?? 0) > 0 ? 'Climb this branch' : 'Start this branch';

// QUIZ-162. One list per branch, held here rather than in the picker, because
// this is what starts the sitting. A branch sitting goes through the ordinary
// start endpoint, which already narrows a bank by tag.
const picked = ref<Record<string, string[]>>({});

const start = async (branch: TrackBranch) => {
  if (!branch.questionerType) return;
  await startType(branch.id, branch.questionerType, picked.value[branch.id] ?? []);
};

/** The questioner behind the whole-role sitting, keyed by track id. QUIZ-132. */
const ROLE_TEST = props.trackId ?? 'backend-developer';

/**
 * QUIZ-162. The whole-role test offers no picker and is sent no tags. It draws
 * across thirteen banks, and a tag from one of them would narrow it to that
 * branch while still reporting itself as a sitting across the role.
 */
const startRoleTest = () => startType(ROLE_TEST, ROLE_TEST, []);

const startType = async (startingId: string, questionerType: string, tags: string[]) => {
  error.value = null;
  starting.value = startingId;
  try {
    const started = await startQuiz(props.hostAddress, questionerType, tags, await session.token());
    if (started.sessionId) emit('gameCreated', started.sessionId, questionerType, started.notice);
    else error.value = started.error;
  } finally {
    starting.value = null;
  }
};
</script>

<style scoped>
.track-page {
  min-height: 100vh;
  background-color: var(--color-bg);
  padding-bottom: 64px;
}

/* ── Header ── */
.track-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 64px;
  padding-bottom: 32px;
  text-align: center;
  position: relative;
}

.track-title {
  font-family: var(--font-heading);
  font-size: var(--type-2xl);
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0 0 12px;
  line-height: 1.2;
}

.track-title-bar {
  width: 48px;
  height: 3px;
  background-color: var(--color-sage);
  border-radius: var(--corner-full);
  margin-bottom: 16px;
}

.track-subtitle {
  font-family: var(--font-body);
  font-size: var(--type-base);
  color: var(--color-text-secondary);
  margin: 0;
}

.track-score {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin: 20px 0 0;
  flex-wrap: wrap;
  justify-content: center;
}

.track-score__number {
  font-family: var(--font-heading);
  font-size: var(--type-2xl);
  font-weight: 700;
  color: var(--color-sage);
  line-height: 1;
}

.track-score__of {
  font-family: var(--font-body);
  font-size: var(--type-sm);
  color: var(--color-text-secondary);
}

.track-score__coverage {
  font-family: var(--font-body);
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  margin-left: 8px;
}

.track-status {
  text-align: center;
  font-family: var(--font-body);
  color: var(--color-text-secondary);
}

/* QUIZ-132. One action above the graph, so the role test reads as the way in
   and the thirteen branches read as the detail behind it. */
.track-test {
  max-width: 896px;
  margin: 0 auto 32px;
  text-align: center;
}

.track-test__start {
  padding: 16px 32px;
  font-size: var(--type-lg);
  font-weight: 600;
  font-family: var(--font-body);
  color: #fff;
  background: var(--color-sage);
  border: none;
  border-radius: var(--corner-lg);
  cursor: pointer;
  transition: background-color var(--duration-base) var(--ease-out);
}

.track-test__start:hover:not(:disabled) {
  background: var(--color-sage-hover);
}

.track-test__start:disabled {
  cursor: default;
  opacity: 0.7;
}

/* QUIZ-656. Once a next step exists it takes the accent, so the role test
   steps down to an outline and the page keeps one focal point. */
.track-test__start--secondary {
  color: var(--color-text-primary);
  background: var(--color-surface);
  border: 1px solid var(--color-border-control);
}

.track-test__start--secondary:hover:not(:disabled) {
  background: var(--color-bg);
}

.track-test__note {
  margin-top: 8px;
  font-family: var(--font-body);
  font-size: var(--type-sm);
  color: var(--color-text-secondary);
}

.error-banner {
  max-width: 896px;
  margin: 0 auto 20px;
}

/* ── The trunk ── */
.track-body {
  max-width: 896px;
  margin: 0 auto;
  padding: 0 24px;
}

/* QUIZ-655. Left-aligned, so an odd last card still reads as the end of the
   path rather than as a centred branch on its own. */
.track-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
}

/* ── Node ── */
/* QUIZ-664. Two rows from the list's grid: the card body, then the topics.
   The card is drawn by its two parts, not by the <li>, so the body stretches
   to the row and keeps closed cards level, while the topic panel sits at the
   top of its row. An open list grows only its own card, and the card beside
   it keeps its size instead of stretching around an empty area. */
.branch {
  display: grid;
  grid-row: span 2;
  grid-template-rows: subgrid;
  row-gap: 0;
}

.branch__main,
.branch__topics {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
}

.branch__main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  /* The same bottom padding with or without topics, so the bodies in a row
     size alike and their action rows stay level. */
  padding: 16px 20px 12px;
  border-bottom: none;
  border-radius: var(--corner-lg) var(--corner-lg) 0 0;
}

.branch__topics {
  align-self: start;
  /* Overlaps the body by a pixel, so no seam shows between the two parts. */
  margin-top: -1px;
  padding: 1px 20px 16px;
  border-top: none;
  border-radius: 0 0 var(--corner-lg) var(--corner-lg);
  box-shadow: var(--shadow-card);
}

/* A branch with no topic picker is one box. */
.branch__main:last-child {
  border-bottom: 1px solid var(--color-border);
  border-radius: var(--corner-lg);
  box-shadow: var(--shadow-card);
}

/* A branch with no bank recedes by sitting flat on the page instead of on a
   raised card. Opacity did the same job by fading the text with it, which put
   the label at 3.75:1 and the body copy at 2.31:1. */
.branch--unbuilt .branch__main {
  background-color: var(--color-bg);
  border-style: dashed;
  box-shadow: none;
}

.branch__label {
  font-family: var(--font-heading);
  font-size: var(--type-base);
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.3;
}

.branch__measures {
  font-family: var(--font-body);
  font-size: var(--type-xs);
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.4;
}

/* QUIZ-146. With the spine gone this is the only place an edge is stated, so
   it is sized to be read rather than skimmed past. */
.branch__after {
  font-family: var(--font-body);
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  margin: 0;
}

.chip {
  align-self: flex-start;
  display: inline-block;
  padding: 2px 8px;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--corner-sm);
  font-family: var(--font-body);
  /* QUIZ-668. 12 px, the floor for a state the player reads. */
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  white-space: nowrap;
}

/* A reached rung is stated by weight and text colour, not by the accent.
   Thirteen sage chips beat the one sage button above them, so the page stopped
   saying which action came first. Declared after .chip: both carry one class,
   so the later rule wins. */
.chip--rated {
  border-color: var(--color-border-control);
  color: var(--color-text-primary);
  font-weight: 600;
}

/* QUIZ-152. The chip carries the word, so the colour is reinforcement and not
   the message. */
.chip--complete {
  border-color: var(--color-sage);
  color: var(--color-sage);
  font-weight: 600;
}

/* QUIZ-656. Sage-hover, because plain sage text measured 4.35:1 on the page
   background (QUIZ-632). */
.chip--next {
  border-color: var(--color-sage-hover);
  color: var(--color-sage-hover);
  font-weight: 600;
}

/* QUIZ-656. The one start button that carries the full accent at rest. */
.branch--next .branch__start:not(:disabled) {
  background-color: var(--color-sage);
  border-color: var(--color-sage);
  color: white;
}

/* A finished branch is still startable, so this changes its edge and nothing
   about whether it can be played. */
.branch--complete .branch__main,
.branch--complete .branch__topics {
  border-color: var(--color-sage);
}

/* Auto, not a fixed gap: a row stretches its cards to one height, and the
   nodes carry different numbers of chips. A fixed gap left the buttons on a
   ragged line across the row. QUIZ-667. A column, so the lessons link sits
   above the start button and takes none of its width. */
.branch__actions {
  margin-top: auto;
  padding-top: 6px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}

/* The accent lands on the node the player is pointing at, the way the lobby
   card's CTA does. Thirteen full-strength buttons would mark nothing. */
.branch__start {
  align-self: stretch;
  padding: 8px;
  min-height: 44px;
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
  border-radius: var(--corner-md);
  font-family: var(--font-body);
  font-size: var(--type-sm);
  font-weight: 600;
  cursor: pointer;
  transition: background-color var(--duration-base) ease, color var(--duration-base) ease;
}

.branch__start:hover:not(:disabled),
.branch:hover .branch__start:not(:disabled) {
  background-color: var(--color-sage);
  border-color: var(--color-sage);
  color: white;
}

/* The keyboard indicator is a ring, not the hover accent. With the pointer
   resting on a card, an identical treatment says nothing about where focus
   sits. The ring clears 3:1 on the surface, the page and the sage hover. */
.branch__start:focus-visible {
  outline: 2px solid var(--color-text-primary);
  outline-offset: 2px;
}

.branch__start:disabled {
  cursor: not-allowed;
  opacity: 0.8;
}

/* QUIZ-667. 24 px tall, the WCAG 2.5.8 minimum. */
.branch__lessons {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  font-family: var(--font-body);
  font-size: var(--type-sm);
  color: var(--color-text-primary);
  text-decoration: underline;
}

@media (max-width: 640px) {
  .track-title {
    font-size: var(--type-xl);
  }

  .track-body {
    padding: 0 16px;
  }

  .track-list {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
