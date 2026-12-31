<script setup lang="ts">
import { computed, onErrorCaptured, ref } from 'vue';
import { Bar } from 'vue-chartjs';
import { BarController, BarElement, CategoryScale, Chart, LinearScale, Tooltip } from 'chart.js';
import type { Graphic } from '../lesson-types';
import { barChartConfig } from './bar-chart-config';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);

const properties = defineProps<{ graphic: Extract<Graphic, { kind: 'bars' }>; alt: string }>();

const BAR_HEIGHT_PX = 48;
const AXIS_HEIGHT_PX = 40;
const failed = ref(false);

const styles = getComputedStyle(document.documentElement);
const config = computed(() => {
  const accentValue = styles.getPropertyValue('--color-accent');
  const textValue = styles.getPropertyValue('--color-text-secondary');
  const bar = accentValue.trim();
  const text = textValue.trim();
  const chartConfig = barChartConfig(properties.graphic, { bar, text });
  return chartConfig;
});

onErrorCaptured(() => {
  failed.value = true;
  return false;
});
</script>

<template>
  <div class="bars-graphic">
    <div v-if="failed" class="bars-fallback">
      <p>{{ alt }}</p>
      <ul>
        <li v-for="bar in graphic.bars" :key="bar.label">{{ bar.label }}: {{ bar.value }} {{ graphic.unit }}</li>
      </ul>
    </div>
    <div v-else :style="{ height: `${graphic.bars.length * BAR_HEIGHT_PX + AXIS_HEIGHT_PX}px` }">
      <Bar :data="config.data" :options="config.options" role="img" :aria-label="alt" />
    </div>
    <p v-if="graphic.note" class="bars-note">{{ graphic.note }}</p>
  </div>
</template>
