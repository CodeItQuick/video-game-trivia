<script setup lang="ts">
import type { Graphic } from '../lesson-types';

defineProps<{ graphic: Extract<Graphic, { kind: 'table' }> }>();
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
          <td v-for="(cell, c) in row" :key="c" class="p-2 border-b border-border align-top">{{ cell }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
