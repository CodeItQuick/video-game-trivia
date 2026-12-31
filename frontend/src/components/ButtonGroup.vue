<script setup lang="ts">
interface Button {
  id: string;
  label: string;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
}

interface Properties {
  buttons: Button[];
  direction?: 'vertical' | 'horizontal' | 'grid';
  maxWidth?: string;
  gap?: string;
  fullWidth?: boolean;
  selectedId?: string;
}

const {
  buttons,
  direction = 'vertical',
  maxWidth = 'max-w-xs',
  gap = 'gap-y-5',
  fullWidth = true,
  selectedId = ''
} = defineProps<Properties>();

const emit = defineEmits<{
  buttonClick: [buttonId: string];
}>();

const handleClick = (button: Button) => {
  if (!button.disabled) {
    emit('buttonClick', button.id);
  }
};

const getVariantClasses = (variant?: string) => {
  // Quiz answers are peers, so none takes the accent at rest. The accent
  // arrives on hover and focus, where it marks the one being chosen.
  const variants = {
    primary: 'bg-surface text-text-primary border-border-control hover:border-accent hover:bg-accent/5',
    secondary: 'bg-surface text-text-primary hover:bg-bg border-border-control',
    danger: 'bg-error-action text-white hover:bg-error-action-hover border-error-action',
    success: 'bg-accent text-white hover:bg-accent-hover border-accent'
  };
  return variants[variant as keyof typeof variants] || variants.secondary;
};

// 'grid' lays the buttons out two across, collapsing to one column on narrow
// screens where two would leave each button too cramped to read.
const getLayoutClasses = () => {
  if (direction === 'grid') {return 'grid grid-cols-1 sm:grid-cols-2';}
  if (direction === 'vertical') {return 'flex flex-col';}
  return 'flex flex-row flex-wrap';
};

const getGapClass = () => {
  const gapClass = direction === 'vertical' ? gap : 'gap-x-3 gap-y-3';
  return gapClass;
};
</script>

<template>
  <div :class="[getLayoutClasses(), fullWidth ? 'w-full' : '', maxWidth, getGapClass()]">
    <button
      v-for="button in buttons"
      :key="button.id"
      :disabled="button.disabled"
      :class="[
        'flex items-center justify-center gap-x-3 text-sm sm:text-base rounded-lg border px-6 py-3 transition-[color,background-color,border-color,scale] duration-200 motion-safe:active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        getVariantClasses(button.variant),
        button.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
        selectedId === button.id ? 'ring-2 ring-accent ring-offset-2' : ''
      ]"
      @click="handleClick(button)"
    >
      <span>{{ button.label }}</span>
    </button>
  </div>
</template>

