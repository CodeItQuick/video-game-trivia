<script setup lang="ts">
/**
QUIZ-1413. A placeholder that holds the slot of this screen. The story replaces the whole file.
*/
import AppButton from '../../../../components/AppButton.vue';
import type { PlayedLessonView } from '../../lesson-types';
import BeliefStrip from '../BeliefStrip.vue';
import LessonHead from '../LessonHead.vue';
import LessonPanel from '../LessonPanel.vue';

const { lesson, bet } = defineProps<{ lesson: PlayedLessonView; bet?: number }>();
const emit = defineEmits<{ next: [] }>();
</script>

<template>
  <LessonPanel :lesson="lesson" class="lesson-panel--split">
    <div class="lesson-panel__side">
      <LessonHead :lesson="lesson" current="play" large />
    </div>
    <div class="lesson-panel__paper">
      <BeliefStrip :belief="lesson.bet.belief" :bet="bet" />
      <AppButton class="panel-button" @click="emit('next')">Go on</AppButton>
    </div>
  </LessonPanel>
</template>
