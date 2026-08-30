<script setup lang="ts">
interface NavItem {
  id: string;
  label: string;
  icon?: string;
}

interface Props {
  items: NavItem[];
  activeItem?: string;
  isDark?: boolean;
}

withDefaults(defineProps<Props>(), {
  activeItem: '',
  isDark: false
});

const emit = defineEmits<{
  itemClick: [itemId: string];
}>();

// These switch an in-page view rather than navigating, so they are buttons.
// As links they went nowhere: href was always '#' and preventDefault ate the
// click, so Cmd- and middle-click did nothing and they announced as links.
const handleClick = (item: NavItem) => {
  emit('itemClick', item.id);
};
</script>

<template>
  <nav :class="['bg-surface border-b border-border', isDark ? 'dark' : '']">
    <div class="container flex items-center justify-center p-6 mx-auto text-gray-600 capitalize dark:text-gray-300">
      <button
        v-for="item in items"
        :key="item.id"
        type="button"
        :aria-current="activeItem === item.id ? 'page' : undefined"
        @click="handleClick(item)"
        :class="[
          'transition-colors duration-300 transform mx-1.5 sm:mx-6',
          'border-b-2',
          activeItem === item.id
            ? 'text-gray-800 dark:text-gray-200 border-sage'
            : 'border-transparent hover:text-gray-800 dark:hover:text-gray-200 hover:border-sage'
        ]"
      >
        <svg
          v-if="item.icon"
          class="w-5 h-5 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          v-html="item.icon"
        />
        <span v-else>{{ item.label }}</span>
      </button>
    </div>
  </nav>
</template>

