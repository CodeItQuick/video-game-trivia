<script setup lang="ts">
import type { Graphic, LessonClaim } from '../lesson-types';
import BarsGraphic from './BarsGraphic.vue';
import FlowGraphic from './FlowGraphic.vue';
import LineupGraphic from './LineupGraphic.vue';
import TableGraphic from './TableGraphic.vue';
import ToggleGraphic from './ToggleGraphic.vue';

defineProps<{ graphic: Graphic; alt: string; rowBadges?: ({ label: string; grade: LessonClaim['grade'] } | null)[] }>();
defineEmits<{ finished: [done: boolean] }>();
</script>

<template>
  <ToggleGraphic v-if="graphic.kind === 'toggle'" :graphic="graphic" />
  <TableGraphic v-else-if="graphic.kind === 'table'" :graphic="graphic" :row-badges="rowBadges" />
  <BarsGraphic v-else-if="graphic.kind === 'bars'" :graphic="graphic" :alt="alt" />
  <FlowGraphic v-else-if="graphic.kind === 'flow'" :graphic="graphic" :alt="alt" />
  <LineupGraphic v-else-if="graphic.kind === 'lineup'" :graphic="graphic" @finished="$emit('finished', $event)" />
</template>
