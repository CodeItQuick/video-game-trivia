<script setup lang="ts">
import { computed } from 'vue';
import { sentenceCase } from '../../progress';
import type { PracticeScope, SubjectFilters } from '../../learning';

/**
Limits a page to one role, branch or topic. QUIZ-1172, QUIZ-1181, QUIZ-1184.
*/
const { filters } = defineProps<{ filters: SubjectFilters }>();
const scope = defineModel<PracticeScope>({ required: true });

// Two branches can hold a topic of one name, so an option names its branch until one is chosen.
const branchLabel = (type: string) => filters.branches.find(branch => branch.questionerType === type)?.label ?? type;
const topics = computed(() => filters.topics.filter(topic => !scope.value.type || topic.questionerType === scope.value.type));
const topicKey = (topic: { questionerType: string; topic: string }) => JSON.stringify([topic.questionerType, topic.topic]);
const chosenTopic = computed(() => (scope.value.topic && scope.value.type ? topicKey({ questionerType: scope.value.type, topic: scope.value.topic }) : ''));

const chooseRole = (track: string) => {
  scope.value = { track: track || undefined };
};
const chooseBranch = (type: string) => {
  scope.value = { track: scope.value.track, type: type || undefined };
};
const chooseTopic = (key: string) => {
  if (!key) {
    scope.value = { ...scope.value, topic: undefined };
    return;
  }
  const [type, topic] = JSON.parse(key);
  scope.value = { ...scope.value, type, topic };
};
const valueOf = (event: Event) => (event.target as HTMLSelectElement).value;
</script>

<template>
  <label class="subject-filter">
    Role
    <select class="subject-filter__role" :value="scope.track ?? ''" @change="chooseRole(valueOf($event))">
      <option value="">Every role</option>
      <option v-for="role in filters.roles" :key="role.id" :value="role.id">{{ role.label }}</option>
    </select>
  </label>
  <label class="subject-filter">
    Branch
    <select class="subject-filter__branch" :value="scope.type ?? ''" @change="chooseBranch(valueOf($event))">
      <option value="">Every branch</option>
      <option v-for="branch in filters.branches" :key="branch.questionerType" :value="branch.questionerType">{{ branch.label }}</option>
    </select>
  </label>
  <label class="subject-filter">
    Topic
    <select class="subject-filter__topic" :value="chosenTopic" @change="chooseTopic(valueOf($event))">
      <option value="">Every topic</option>
      <option v-for="topic in topics" :key="topicKey(topic)" :value="topicKey(topic)">
        {{ scope.type ? sentenceCase(topic.topic) : `${sentenceCase(topic.topic)} · ${branchLabel(topic.questionerType)}` }}
      </option>
    </select>
  </label>
</template>

<style scoped>
.subject-filter {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  font-size: var(--type-sm);
}

.subject-filter select {
  width: 100%;
  min-height: 44px;
  padding: 0 12px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border-control);
  border-radius: var(--corner-md);
}
</style>
