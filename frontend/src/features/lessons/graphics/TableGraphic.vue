<script setup lang="ts">
import { gradeClass } from '../../../components/grade-class';
import type { Graphic, LessonClaim } from '../lesson-types';

// QUIZ-729. `rowBadges` holds the badge of each row, from the claim that the row names.
defineProps<{ graphic: Extract<Graphic, { kind: 'table' }>; rowBadges?: ({ label: string; grade: LessonClaim['grade'] } | null)[] }>();
</script>

<template>
  <div class="table-graphic overflow-x-auto">
    <table class="w-full text-left">
      <thead>
        <tr>
          <th v-for="column in graphic.columns" :key="column" scope="col" class="p-2 border-b border-border align-top font-semibold">{{ column }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, r) in graphic.rows" :key="r">
          <!-- QUIZ-693. Each cell starts at the top of its row, so short cells line up with long ones. -->
          <td v-for="(cell, c) in row" :key="c" class="p-2 border-b border-border align-top">
            {{ cell }}
            <span v-if="c === 0 && rowBadges?.[r]" class="table-badge flex flex-wrap items-center gap-2 mt-1 text-sm">
              <span class="px-2 py-0.5 rounded text-xs font-bold" :class="gradeClass(rowBadges[r]!.grade)">{{ rowBadges[r]!.grade }}</span>
              <span class="font-semibold">{{ rowBadges[r]!.label }}</span>
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
