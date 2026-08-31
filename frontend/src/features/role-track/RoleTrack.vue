<template>
  <div class="track-page">
    <header class="track-header">
      <button type="button" class="track-back" @click="emit('back')">← All quizzes</button>
      <h1 class="track-title">{{ track?.label ?? 'Role track' }}</h1>
      <div class="track-title-bar" aria-hidden="true"></div>
      <p class="track-subtitle">
        Every branch of the role, in the order they build on each other.
      </p>
    </header>

    <p v-if="loading" class="track-status">Loading the track…</p>

    <div v-else-if="error" class="error-banner" role="alert">
      <span>{{ error }}</span>
      <button type="button" class="error-dismiss" @click="load">Try again</button>
    </div>

    <div v-else class="track-body">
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
            <p v-if="branch.dependsOn.length" class="branch__after">
              After {{ branch.dependsOn.map(labelFor).join(' and ') }}
            </p>
            <span v-if="!branch.built" class="chip chip--unbuilt">No bank yet</span>
            <span
              v-else-if="branch.rating"
              class="chip"
              :class="branch.rating.level > 0 ? 'chip--rated' : 'chip--unplayed'"
            >{{ branch.rating.label }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { playerId } from '../../player-identity';

const props = defineProps<{
  hostAddress: string;
  trackId?: string;
}>();

const emit = defineEmits<{ back: [] }>();

interface BranchRating {
  level: 0 | 1 | 2 | 3 | 4;
  label: string;
  tier: string | null;
}

interface TrackBranch {
  id: string;
  label: string;
  questionerType: string | null;
  dependsOn: string[];
  built: boolean;
  /** Null on a branch with no bank: there is nothing to have reached. */
  rating: BranchRating | null;
}

interface Track {
  id: string;
  label: string;
  branches: TrackBranch[];
}

const track = ref<Track | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);

const load = async () => {
  loading.value = true;
  error.value = null;
  try {
    const id = props.trackId ?? 'backend-developer';
    // The same localStorage GUID the lobby sends when it starts a sitting. It is
    // what makes the ratings this player's rather than nobody's.
    const response = await fetch(
      `${props.hostAddress}/api/track?track=${encodeURIComponent(id)}&player_id=${playerId()}`,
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

const labelFor = (id: string): string =>
  track.value?.branches.find(branch => branch.id === id)?.label ?? id;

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

.track-status {
  text-align: center;
  font-family: var(--font-body);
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
