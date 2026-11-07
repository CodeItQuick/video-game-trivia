<script setup lang="ts">
import type { Graphic } from '../lesson-types';

defineProps<{ graphic: Extract<Graphic, { kind: 'table' }> }>();
</script>

<template>
  <div class="table-graphic overflow-x-auto">
    <table class="w-full text-left">
      <thead>
        <tr>
          <th v-for="column in graphic.columns" :key="column" scope="col" class="p-2 border-b border-border">{{ column }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, r) in graphic.rows" :key="r">
          <td v-for="(cell, c) in row" :key="c" class="p-2 border-b border-border">{{ cell }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
