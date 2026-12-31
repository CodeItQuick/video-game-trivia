<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { MermaidConfig } from 'mermaid';
import type { Graphic } from '../lesson-types';
import { mermaidSource } from './mermaid-source';

const properties = defineProps<{ graphic: Extract<Graphic, { kind: 'flow' }>; alt: string }>();

const svg = ref('');
const failed = ref(false);

onMounted(async () => {
  try {
    const source = mermaidSource(properties.graphic);
    const { default: mermaid } = await import('mermaid');
    const styles = getComputedStyle(document.documentElement);
    const cssColor = (name: string) => {
      const value = styles.getPropertyValue(name);
      const color = value.trim();
      return color;
    };
    const textPrimary = cssColor('--color-text-primary');
    const accent = cssColor('--color-accent');
    const textSecondary = cssColor('--color-text-secondary');
    const pageBackground = cssColor('--color-bg');
    const config: MermaidConfig = {
      startOnLoad: false,
      securityLevel: 'strict',
      theme: 'base',
      // A top-down flow scales down only a little to fit its column, so text stays readable at 375 px.
      flowchart: { useMaxWidth: true, nodeSpacing: 24 },
      themeCSS: `.edgeLabel, .edgeLabel p, .edgeLabel span { color: ${textPrimary}; }`,
      themeVariables: {
        primaryColor: accent,
        primaryTextColor: 'white',
        lineColor: textSecondary,
        // An edge label on the page color reads as a gap in the line, not a box on it.
        edgeLabelBackground: pageBackground,
      },
    };
    mermaid.initialize(config);
    // The id only has to be unique on the page. A UUID is unique, as in player-identity.ts.
    const uniqueId = crypto.randomUUID();
    const diagramId = `flow-${uniqueId}`;
    const rendered = await mermaid.render(diagramId, source);
    svg.value = rendered.svg;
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
