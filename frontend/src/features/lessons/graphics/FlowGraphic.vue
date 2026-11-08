<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { Graphic } from '../lesson-types';
import { mermaidSource } from './mermaid-source';

const props = defineProps<{ graphic: Extract<Graphic, { kind: 'flow' }>; alt: string }>();

const svg = ref('');
const failed = ref(false);

onMounted(async () => {
  try {
    const source = mermaidSource(props.graphic);
    const { default: mermaid } = await import('mermaid');
    const styles = getComputedStyle(document.documentElement);
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: 'base',
      // A top-down flow scales down only a little to fit its column, so text stays readable at 375 px.
      flowchart: { useMaxWidth: true, nodeSpacing: 24 },
      themeCSS: `.edgeLabel, .edgeLabel p, .edgeLabel span { color: ${styles.getPropertyValue('--color-text-primary').trim()}; }`,
      themeVariables: {
        primaryColor: styles.getPropertyValue('--color-sage').trim(),
        primaryTextColor: '#ffffff',
        lineColor: styles.getPropertyValue('--color-text-secondary').trim(),
        // An edge label on the page color reads as a gap in the line, not a box on it.
        edgeLabelBackground: styles.getPropertyValue('--color-bg').trim(),
      },
    });
    svg.value = (await mermaid.render(`flow-${Math.random().toString(36).slice(2)}`, source)).svg;
  } catch {
    failed.value = true;
  }
});
</script>

<template>
  <div v-if="failed" class="flow-fallback">
    <p>{{ alt }}</p>
    <ol>
      <li v-for="node in graphic.nodes" :key="node.id">{{ node.label }}</li>
    </ol>
  </div>
  <div v-else class="flow-graphic overflow-x-auto" role="img" :aria-label="alt" v-html="svg" />
</template>
