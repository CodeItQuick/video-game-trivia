<template>
  <!-- QUIZ-078. Optional: picking nothing behaves exactly as before. -->
  <div class="topics">
    <!-- QUIZ-654. Closed by default. A dozen open pickers put about sixty chips
         beside the one primary action, and a full sitting needs none of them. -->
    <button
      type="button"
      :id="`topics-toggle-${pickerId}`"
      class="topics-toggle"
      :aria-expanded="open"
      :aria-controls="`topics-${pickerId}`"
      @click="toggleOpen"
    >{{ toggleLabel }}</button>
    <div v-if="open" :id="`topics-${pickerId}`" class="topics-list">
      <p v-if="!topics" class="topics-hint">Loading topics…</p>
      <p v-else-if="failed" class="topics-hint">Failed to load the topics for this quiz.</p>
      <!-- QUIZ-670. The count on a chip had no label, so it read as a score. -->
      <p v-else class="topics-hint">
        Pick up to {{ maxTags }}. Anything else stays out of the sitting. The number is the questions left for you.
      </p>
      <button
        v-for="topic in topics ?? []"
        :key="topic.tag"
        type="button"
        :id="`topic-${pickerId}-${slug(topic.tag)}`"
        class="topic-chip"
        :class="{
          'topic-chip--picked': modelValue.includes(topic.tag),
          'topic-chip--short': tooFewLeft(topic),
        }"
        :disabled="tooFewLeft(topic) || (!modelValue.includes(topic.tag) && modelValue.length >= maxTags)"
        @click="togglePick(topic.tag)"
      >
        {{ topic.tag }} <span class="topic-chip__count">{{ topic.questions }}<span class="sr-only"> questions left for you</span></span>
        <span v-if="tooFewLeft(topic)" class="sr-only">{{ shortReason(topic) }}</span>
      </button>
      <!-- QUIZ-631. The reason, visible: a title showed only on hover, so touch
           and keyboard users never saw it. Each struck chip already tells a
           screen reader its own count, so this line is hidden from one. -->
      <p v-if="(topics ?? []).some(tooFewLeft)" class="topics-hint" aria-hidden="true">
        Struck-out topics have fewer than {{ questionsNeeded }} questions left for you.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * The topic picker, for one quiz. QUIZ-078, extracted by QUIZ-162.
 *
 * The lobby card and a track branch card offer the same choice, so the fetch,
 * the pick cap and the unpickable rule live here rather than twice. The picks
 * live in the caller, because the caller is what starts the sitting: this
 * component stores nothing, and closing the tab forgets them.
 */
import { computed, ref } from 'vue';
import { playerId } from '../player-identity';
import { useAuthSession } from '../auth-session';

interface Topic { tag: string; questions: number }

const props = defineProps<{
  /** Unique per card, because both callers render one picker per quiz. */
  pickerId: string;
  hostAddress: string;
  questionerType: string;
  modelValue: string[];
}>();

const emit = defineEmits<{ 'update:modelValue': [picked: string[]] }>();

const session = useAuthSession();

const topics = ref<Topic[] | null>(null);
const failed = ref(false);
const maxTags = ref(2);
// QUIZ-158. How many questions a sitting asks, so a topic holding fewer is
// offered as unpickable rather than refused after the player commits to it.
const questionsNeeded = ref(0);

const open = ref(false);

// QUIZ-654. A closed list still names its picks, so a narrowed sitting is
// never hidden behind the toggle.
const toggleLabel = computed(() => {
  if (open.value) return 'Hide topics';
  if (props.modelValue.length > 0) return `Topics: ${props.modelValue.length} picked`;
  return 'Pick topics';
});

// QUIZ-654. The list loads on its first open, not with the card, so a page of
// closed pickers sends no requests.
const toggleOpen = () => {
  open.value = !open.value;
  if (open.value && topics.value === null) void loadTopics();
};

const loadTopics = async () => {
  try {
    // QUIZ-158. Identified the same way the start request is, because the
    // counts are what this player can still be asked and not what the bank holds.
    const token = await session.token();
    const response = await fetch(
      `${props.hostAddress}/api/tags?questioner_type=${props.questionerType}&player_id=${playerId()}`,
      ...(token ? [{ headers: { Authorization: `Bearer ${token}` } }] : []),
    );
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    const body = await response.json();
    topics.value = body.tags ?? [];
    maxTags.value = body.maxTags ?? maxTags.value;
    questionsNeeded.value = body.questionsNeeded ?? questionsNeeded.value;
  } catch {
    failed.value = true;
    topics.value = [];
  }
};

/**
 * A tag, as an HTML id. QUIZ-159 gave a category spaces and an ampersand, and
 * the chip id was the tag itself, which is neither a valid id nor a selector
 * anything can find.
 */
const slug = (tag: string): string => tag.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const tooFewLeft = (topic: Topic): boolean => topic.questions < questionsNeeded.value;

const shortReason = (topic: Topic): string =>
  `Only ${topic.questions} left for you, and a sitting asks ${questionsNeeded.value}.`;

const togglePick = (tag: string) => {
  const next = props.modelValue.includes(tag)
    ? props.modelValue.filter(picked => picked !== tag)
    : [...props.modelValue, tag].slice(0, maxTags.value);
  emit('update:modelValue', next);
};
</script>

<style scoped>
.topics {
  position: relative;
  z-index: 1;
  /* A deliberate hole in the card's hit target, so it must not take the card's
     pointer. Its own buttons set theirs back. */
  cursor: default;
}

.topics-toggle {
  padding: 4px 0;
  border: none;
  background: none;
  font-family: var(--font-body);
  font-size: var(--type-xs);
  font-weight: 600;
  color: var(--color-text-secondary);
  text-decoration: underline;
  cursor: pointer;
}

.topics-toggle:focus-visible {
  outline: 2px solid var(--color-text-primary);
  outline-offset: 2px;
}

.topics-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

.topics-hint {
  width: 100%;
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
}

.topic-chip {
  padding: 3px 10px;
  border: 1px solid var(--color-border);
  border-radius: var(--corner-full);
  background-color: var(--color-bg);
  font-family: var(--font-body);
  font-size: var(--type-xs);
  color: var(--color-text-secondary);
  cursor: pointer;
}

/* QUIZ-631. A 44 px touch target on touch screens only, so the desktop card
   keeps its compact chips. */
@media (pointer: coarse) {
  .topic-chip,
  .topics-toggle {
    min-height: 44px;
  }
}

.topic-chip--picked {
  background-color: var(--color-sage);
  border-color: var(--color-sage);
  color: white;
}

.topic-chip:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* QUIZ-158. Struck through, so a topic that cannot fill a sitting reads
   differently from one disabled only because the pick limit is reached. */
.topic-chip--short {
  text-decoration: line-through;
}

.topic-chip__count {
  opacity: 0.7;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
