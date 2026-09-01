<template>
  <div class="track-page">
    <header class="track-header">
      <button type="button" class="track-back" @click="emit('back')">← All quizzes</button>
      <h1 class="track-title">{{ track?.label ?? 'Role track' }}</h1>
      <div class="track-title-bar" aria-hidden="true"></div>
      <p class="track-subtitle">
        Every branch of the role, in the order they build on each other.
      </p>

      <!-- QUIZ-150. The role reads as its weakest branch, so "Staff on all
           thirteen" and "Staff Backend Developer" are one statement. QUIZ-122's
           point is kept: the count travels with the word, so one branch at
           Staff cannot read as mastery of the role. -->
      <div v-if="track?.rating" class="track-score">
        <template v-if="!track.unlocked">
          <p class="track-score__locked">Take the test to see your level</p>
        </template>
        <template v-else-if="finished">
          <p class="track-score__level">Staff {{ track.label }}</p>
          <p class="track-score__coverage">All {{ track.rating.rateable }} branches at Staff</p>
        </template>
        <template v-else>
          <p class="track-score__level">{{ track.rating.label }} {{ track.label }}</p>
          <p class="track-score__coverage">
            {{ track.rating.atStaff }} of {{ track.rating.rateable }} branches at Staff ·
            {{ track.rating.started }} started
          </p>
        </template>
      </div>
    </header>

    <!-- QUIZ-132. Thirteen branches is thirteen sittings, which nobody plays
         through on a first visit. One sitting crosses the whole role, so it is
         the primary action and every branch below it is the long way round. -->
    <div v-if="!loading && track" class="track-test">
      <button
        type="button"
        id="start-role-test"
        class="track-test__start"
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

      <div v-for="(row, depth) in levels" :key="depth" class="track-level">
        <div class="track-spine" aria-hidden="true"></div>
        <ul class="track-row">
          <li
            v-for="branch in row"
            :key="branch.id"
            class="branch"
            :class="{ 'branch--unbuilt': !branch.built }"
            :id="`branch-${branch.id}`"
          >
            <h2 class="branch__label">{{ branch.label }}</h2>
            <!-- QUIZ-121. Without it the node is a picture and a number. -->
            <p v-if="measures(branch)" class="branch__measures">{{ measures(branch) }}</p>
            <p v-if="branch.dependsOn.length" class="branch__after">
              After {{ branch.dependsOn.map(labelFor).join(' and ') }}
            </p>
            <span v-if="!branch.built" class="chip chip--unbuilt">No bank yet</span>
            <span v-else-if="!track?.unlocked" class="chip chip--locked">Locked</span>
            <span
              v-else-if="branch.rating"
              class="chip"
              :class="branch.rating.level > 0 ? 'chip--rated' : 'chip--unplayed'"
            >{{ branch.rating.label }}<template v-if="branch.rating.accuracy !== null"> · {{ branch.rating.accuracy }}% correct</template></span>
            <!-- QUIZ-123. A rung means nothing without a reference, and no
                 reference at all beats one built on four plays. -->
            <span
              v-if="branch.cohort?.percentile !== null && branch.cohort !== null"
              class="chip chip--cohort"
            >Ahead of {{ branch.cohort.percentile }}% of players</span>

            <!-- QUIZ-120. Without this the track is a page a player reads and
                 then leaves, and the tier it shows changes somewhere else. -->
            <p v-if="branch.built && !track?.unlocked" class="branch__locked">
              The 10-question test unlocks this branch.
            </p>

            <button
              v-if="branch.built && track?.unlocked"
              type="button"
              class="branch__start"
              :id="`start-branch-${branch.id}`"
              :disabled="starting === branch.id"
              @click="start(branch)"
            >
              {{ starting === branch.id ? 'Starting…' : startLabel(branch) }}
            </button>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { playerId } from '../../player-identity';
import { startQuiz } from '../../start-quiz';
import { useAuthSession } from '../../auth-session';
import { quizRegistry } from '../../quiz-registry/quiz-registry';

const props = defineProps<{
  hostAddress: string;
  trackId?: string;
}>();

const emit = defineEmits<{
  back: [];
  gameCreated: [sessionId: string, questionerType: string];
}>();

interface BranchRating {
  level: 0 | 1 | 2 | 3 | 4;
  label: string;
  /** Questions of this branch answered correctly, ever. QUIZ-147. */
  correct: number;
  /** Questions of this branch the player can be asked. QUIZ-148 caps it. */
  of: number;
  /** Null until the player has answered something on this branch. */
  accuracy: number | null;
}

interface Cohort {
  plays: number;
  percentile: number | null;
  threshold: number;
}

interface TrackBranch {
  id: string;
  label: string;
  questionerType: string | null;
  dependsOn: string[];
  built: boolean;
  /** Null on a branch with no bank: there is nothing to have reached. */
  rating: BranchRating | null;
  /** Null on an unbuilt branch, and percentile null below the play threshold. */
  cohort: Cohort | null;
}

interface TrackScore {
  /** The rung every rateable branch has at least reached. QUIZ-150. */
  level: 0 | 1 | 2 | 3 | 4;
  label: string;
  atStaff: number;
  started: number;
  rateable: number;
}

interface Track {
  id: string;
  label: string;
  /** False until the player has finished the role test. QUIZ-149. */
  unlocked: boolean;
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
  } catch {
    error.value = 'Failed to load the track.';
  } finally {
    loading.value = false;
  }
};

onMounted(load);

/** Every rateable branch at the top rung, which is the end of the role. */
const finished = computed(
  () => !!track.value?.rating.rateable && track.value.rating.atStaff === track.value.rating.rateable,
);

const labelFor = (id: string): string =>
  track.value?.branches.find(branch => branch.id === id)?.label ?? id;

/** What this branch's quiz measures, from the registry. Empty on an unbuilt branch. */
const measures = (branch: TrackBranch): string =>
  quizRegistry.find(quiz => quiz.questionerType === branch.questionerType)?.description ?? '';

const starting = ref<string | null>(null);

/** A branch already sat invites the player back to climb, not to begin again. */
const startLabel = (branch: TrackBranch): string =>
  (branch.rating?.level ?? 0) > 0 ? 'Climb this branch' : 'Start this branch';

const start = async (branch: TrackBranch) => {
  if (!branch.questionerType) return;
  await startType(branch.id, branch.questionerType);
};

/** The questioner behind the whole-role sitting. QUIZ-132. */
const ROLE_TEST = 'backend-developer';

const startRoleTest = () => startType(ROLE_TEST, ROLE_TEST);

const startType = async (startingId: string, questionerType: string) => {
  error.value = null;
  starting.value = startingId;
  try {
    const started = await startQuiz(props.hostAddress, questionerType, [], await session.token());
    if (started.sessionId) emit('gameCreated', started.sessionId, questionerType);
    else error.value = started.error;
  } finally {
    starting.value = null;
  }
};

/**
 * How many branches stand between this one and the start of the track. A branch
 * sits one row below the deepest thing it depends on, which is what turns a list
 * of edges into a roadmap without measuring anything in the DOM.
 */
const depthOf = (branch: TrackBranch, branches: TrackBranch[], seen: Set<string>): number => {
  if (branch.dependsOn.length === 0 || seen.has(branch.id)) return 0;
  seen.add(branch.id);
  const depths = branch.dependsOn.map(id => {
    const parent = branches.find(candidate => candidate.id === id);
    return parent ? depthOf(parent, branches, seen) + 1 : 0;
  });
  seen.delete(branch.id);
  return Math.max(...depths);
};

const levels = computed<TrackBranch[][]>(() => {
  const branches = track.value?.branches ?? [];
  const rows: TrackBranch[][] = [];
  for (const branch of branches) {
    const depth = depthOf(branch, branches, new Set());
    (rows[depth] ??= []).push(branch);
  }
  return rows.filter(row => row !== undefined);
});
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

.track-back {
  align-self: flex-start;
  margin-left: 24px;
  margin-bottom: 24px;
  background: none;
  border: none;
  padding: 8px;
  min-height: 44px;
  font-family: var(--font-body);
  font-size: 0.9rem;
  color: var(--color-text-secondary);
  cursor: pointer;
}

.track-back:hover,
.track-back:focus-visible {
  color: var(--color-text-primary);
}

.track-title {
  font-family: var(--font-heading);
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0 0 12px;
  line-height: 1.2;
}

.track-title-bar {
  width: 48px;
  height: 3px;
  background-color: var(--color-sage);
  border-radius: 2px;
  margin-bottom: 16px;
}

.track-subtitle {
  font-family: var(--font-body);
  font-size: 1rem;
  color: var(--color-text-secondary);
  margin: 0;
}

.track-score {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 20px;
  text-align: center;
}

.track-score__level {
  font-family: var(--font-heading);
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--color-sage);
  line-height: 1.2;
  margin: 0;
}

.track-score__locked {
  font-family: var(--font-body);
  font-size: 1rem;
  color: var(--color-text-secondary);
  margin: 0;
}

.track-score__coverage {
  font-family: var(--font-body);
  font-size: 0.8rem;
  color: var(--color-text-secondary);
  margin: 6px 0 0;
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
  font-size: 1.125rem;
  font-weight: 600;
  font-family: var(--font-body);
  color: #fff;
  background: var(--color-sage);
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: background-color 200ms var(--ease-out);
}

.track-test__start:hover:not(:disabled) {
  background: var(--color-sage-hover);
}

.track-test__start:disabled {
  cursor: default;
  opacity: 0.7;
}

.track-test__note {
  margin-top: 8px;
  font-family: var(--font-body);
  font-size: 0.875rem;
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

.track-level {
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* The line between one row and the next. The first row has one above it too,
   which reads as the track running off the top of the header. */
.track-spine {
  width: 2px;
  height: 28px;
  background-color: var(--color-border);
}

.track-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
}

/* ── Node ── */
.branch {
  flex: 0 1 260px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 16px 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.branch--unbuilt {
  opacity: 0.55;
  border-style: dashed;
  box-shadow: none;
}

.branch__label {
  font-family: var(--font-heading);
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.3;
}

.branch__measures {
  font-family: var(--font-body);
  font-size: 0.8rem;
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.4;
}

.branch__after {
  font-family: var(--font-body);
  font-size: 0.72rem;
  color: var(--color-text-secondary);
  margin: 0;
}

.chip {
  align-self: flex-start;
  display: inline-block;
  padding: 2px 8px;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  font-family: var(--font-body);
  font-size: 0.72rem;
  color: var(--color-text-secondary);
  white-space: nowrap;
}

/* A reached rung is the one thing on the node worth the accent. Declared after
   .chip: both carry one class, so the later rule wins. */
.chip--rated {
  background-color: var(--color-sage);
  border-color: var(--color-sage);
  color: white;
  font-weight: 600;
}

/* A branch the player has never sat says so, rather than reading as a zero. */
.chip--unplayed {
  border-style: dashed;
}

/* QUIZ-149. A locked branch reads as not yet open, not as a failure. */
.chip--locked {
  border-style: dashed;
}

.branch__locked {
  font-family: var(--font-body);
  font-size: 0.72rem;
  color: var(--color-text-secondary);
  margin: 4px 0 0;
}

.chip--cohort {
  white-space: normal;
}

/* The accent lands on the node the player is pointing at, the way the lobby
   card's CTA does. Thirteen full-strength buttons would mark nothing. */
.branch__start {
  margin-top: 4px;
  padding: 8px;
  min-height: 44px;
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  font-family: var(--font-body);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 200ms ease, color 200ms ease;
}

.branch__start:hover:not(:disabled),
.branch:hover .branch__start:not(:disabled),
.branch__start:focus-visible {
  background-color: var(--color-sage);
  border-color: var(--color-sage);
  color: white;
  outline: none;
}

.branch__start:disabled {
  cursor: not-allowed;
  opacity: 0.8;
}

@media (max-width: 640px) {
  .track-title {
    font-size: 1.8rem;
  }

  .track-body {
    padding: 0 16px;
  }

  .branch {
    flex: 1 1 100%;
  }
}
</style>
