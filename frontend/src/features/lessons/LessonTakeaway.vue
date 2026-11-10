<script setup lang="ts">
import type { ApplyStep } from './lesson-types';

defineProps<{ steps: ApplyStep[] }>();
</script>

<template>
  <h3 class="font-semibold mb-2">So what do you do?</h3>
  <p v-for="step in steps" :key="step.text" class="mb-2">{{ step.text }}</p>
  <p class="text-sm italic">Our conclusion from the findings above. No study tested it directly.</p>
</template>
