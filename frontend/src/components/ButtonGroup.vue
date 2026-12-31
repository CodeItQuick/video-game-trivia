<script setup lang="ts">
interface Button {
  id: string;
  label: string;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
}

interface Properties {
  buttons: Button[];
  direction?: 'vertical' | 'horizontal';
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

const getLayoutClasses = () => direction === 'vertical' ? 'flex flex-col' : 'flex flex-row flex-wrap';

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
        'flex items-center gap-x-3 min-h-15 text-left text-base font-medium rounded-(--corner-lg) border px-5.5 py-2.5 transition-[color,background-color,border-color,scale] duration-200 motion-safe:active:scale-[0.97] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent-hover',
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

