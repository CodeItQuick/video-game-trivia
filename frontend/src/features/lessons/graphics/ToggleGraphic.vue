<script setup lang="ts">
import { computed, ref } from 'vue';
import { ToggleGroupItem, ToggleGroupRoot } from 'reka-ui';
import type { Graphic } from '../lesson-types';

const properties = defineProps<{ graphic: Extract<Graphic, { kind: 'toggle' }> }>();

const open = ref('0');
const state = computed(() => {
  const openIndex = Number(open.value);
  const openState = properties.graphic.states[openIndex]!;
  return openState;
});

// An empty value means the reader clicked the open control. Keep the open state.
const select = (value: unknown) => {
  const isStateValue = typeof value === 'string' && value !== '';
  if (isStateValue) {open.value = value;}
};
</script>

<template>
  <div class="toggle-graphic">
    <p class="mb-2">{{ graphic.prompt }}</p>
    <ToggleGroupRoot
      type="single"
      :model-value="open"
      class="flex gap-2 mb-3"
      @update:model-value="select"
    >
      <ToggleGroupItem
        v-for="(s, i) in graphic.states"
        :key="s.label"
        :value="String(i)"
        class="px-3 py-1 rounded border border-border-control data-[state=on]:bg-accent data-[state=on]:text-white"
      >
        {{ s.label }}
      </ToggleGroupItem>
    </ToggleGroupRoot>
    <ul class="flex flex-wrap gap-2 mb-2">
      <li
        v-for="item in state.items"
        :key="item.name"
        class="toggle-item px-2 py-0.5 rounded border"
        :class="{
          'border-rose text-rose-text font-semibold': item.mark === 'warn',
          'border-accent text-accent-text font-semibold': item.mark === 'good',
        }"
      >
        <span v-if="item.mark === 'warn'" aria-label="Warning">! </span>
        <span v-else-if="item.mark === 'good'" aria-label="Good">+ </span>{{ item.name }}
      </li>
    </ul>
    <p class="toggle-caption">{{ state.caption }}</p>
  </div>
</template>
