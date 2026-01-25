<script setup lang="ts">
interface NavItem {
  id: string;
  label: string;
  icon?: string;
  href?: string;
}

interface Props {
  items: NavItem[];
  activeItem?: string;
  isDark?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  activeItem: '',
  isDark: false
});

const emit = defineEmits<{
  itemClick: [itemId: string];
}>();

const handleClick = (item: NavItem, event: Event) => {
  event.preventDefault();
  emit('itemClick', item.id);
};
</script>

<template>
  <nav :class="['bg-white shadow dark:bg-gray-800', isDark ? 'dark' : '']">
    <div class="container flex items-center justify-center p-6 mx-auto text-gray-600 capitalize dark:text-gray-300">
      <a
        v-for="item in items"
        :key="item.id"
        :href="item.href || '#'"
        @click="handleClick(item, $event)"
        :class="[
          'transition-colors duration-300 transform mx-1.5 sm:mx-6',
          'border-b-2',
          activeItem === item.id
            ? 'text-gray-800 dark:text-gray-200 border-blue-500'
            : 'border-transparent hover:text-gray-800 dark:hover:text-gray-200 hover:border-blue-500'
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
      </a>
    </div>
  </nav>
</template>

