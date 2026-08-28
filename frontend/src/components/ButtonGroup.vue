<script setup lang="ts">
interface Button {
  id: string;
  label: string;
  icon?: string; // Optional icon (emoji or SVG string)
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
}

interface Props {
  buttons: Button[];
  direction?: 'vertical' | 'horizontal' | 'grid';
  maxWidth?: string;
  gap?: string;
  fullWidth?: boolean;
  selectedId?: string;
  isDark?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  direction: 'vertical',
  maxWidth: 'max-w-xs',
  gap: 'gap-y-5',
  fullWidth: true,
  selectedId: '',
  isDark: false
});

const emit = defineEmits<{
  buttonClick: [buttonId: string];
}>();

const handleClick = (button: Button) => {
  if (!button.disabled) {
    emit('buttonClick', button.id);
  }
};

const getVariantClasses = (variant?: string) => {
  const variants = {
    primary: 'bg-gray-600 text-white hover:bg-gray-700 border-gray-600',
    secondary: 'bg-white text-gray-700 hover:bg-gray-100 border-gray-300 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-800',
    danger: 'bg-red-600 text-white hover:bg-red-700 border-red-600',
    success: 'bg-green-600 text-white hover:bg-green-700 border-green-600'
  };
  return variants[variant as keyof typeof variants] || variants.secondary;
};

// 'grid' lays the buttons out two across, collapsing to one column on narrow
// screens where two would leave each button too cramped to read.
const getLayoutClasses = () => {
  if (props.direction === 'grid') return 'grid grid-cols-1 sm:grid-cols-2';
  if (props.direction === 'vertical') return 'flex flex-col';
  return 'flex flex-row flex-wrap';
};

const getGapClass = () => {
  if (props.direction === 'vertical') {
    return props.gap;
  }
  return 'gap-x-3 gap-y-3';
};
</script>

<template>
  <div :class="[getLayoutClasses(), fullWidth ? 'w-full' : '', maxWidth, getGapClass()]">
    <button
      v-for="button in buttons"
      :key="button.id"
      :disabled="button.disabled"
      :class="[
        'flex items-center justify-center gap-x-3 text-sm sm:text-base rounded-lg duration-300 transition-colors border px-8 py-2.5',
        getVariantClasses(button.variant),
        button.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
        selectedId === button.id ? 'ring-2 ring-blue-500 ring-offset-2' : ''
      ]"
      @click="handleClick(button)"
    >
      <span v-if="button.icon" v-html="button.icon"></span>
      <span>{{ button.label }}</span>
    </button>
  </div>
</template>

