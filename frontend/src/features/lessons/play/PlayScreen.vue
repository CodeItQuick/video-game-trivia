<script setup lang="ts">
/**
QUIZ-1408. The second screen of a lesson: the toy that its data names. Every toy takes the
lesson and the bet, and asks for the next step once it made its point.
*/
import type { Component } from 'vue';
import type { PlayedLessonView, ToyName } from '../lesson-types';
import DrawYourGuessToy from './toys/DrawYourGuessToy.vue';
import FindTheTargetToy from './toys/FindTheTargetToy.vue';
import MoveTheLensToy from './toys/MoveTheLensToy.vue';
import PullAPageToy from './toys/PullAPageToy.vue';
import ShieldToy from './toys/ShieldToy.vue';
import StopTheRunToy from './toys/StopTheRunToy.vue';
import TemperatureToy from './toys/TemperatureToy.vue';

const TOYS: Record<ToyName, Component> = {
  temperature: TemperatureToy,
  'stop-the-run': StopTheRunToy,
  'pull-a-page': PullAPageToy,
  'find-the-target': FindTheTargetToy,
  'move-the-lens': MoveTheLensToy,
  'draw-your-guess': DrawYourGuessToy,
  shield: ShieldToy,
};

const { lesson, bet } = defineProps<{ lesson: PlayedLessonView; bet?: number }>();
const emit = defineEmits<{ next: [] }>();
</script>

<template>
  <component :is="TOYS[lesson.play.toy]" :lesson="lesson" :bet="bet" @next="emit('next')" />
</template>
