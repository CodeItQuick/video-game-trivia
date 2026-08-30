<script setup lang="ts">
interface Props {
  title?: string;
  description?: string;
  date?: string;
  category?: string;
  categoryColor?: string;
  readMoreUrl?: string;
  authorName?: string;
  authorAvatar?: string;
  authorUrl?: string;
  isDark?: boolean;
  showReadMore?: boolean;
  showHeader?: boolean;
}

withDefaults(defineProps<Props>(), {
  title: '',
  description: '',
  date: '',
  category: '',
  categoryColor: 'bg-gray-600 hover:bg-gray-500',
  readMoreUrl: '#',
  authorName: '',
  authorAvatar: '',
  authorUrl: '#',
  isDark: false,
  showReadMore: true,
  showHeader: true
});

const emit = defineEmits<{
  titleClick: [];
  readMoreClick: [];
  categoryClick: [];
  authorClick: [];
}>();

const handleTitleClick = (event: Event) => {
  event.preventDefault();
  emit('titleClick');
};

const handleReadMoreClick = (event: Event) => {
  event.preventDefault();
  emit('readMoreClick');
};

const handleCategoryClick = (event: Event) => {
  event.preventDefault();
  emit('categoryClick');
};

const handleAuthorClick = (event: Event) => {
  event.preventDefault();
  emit('authorClick');
};
</script>

<template>
  <div :class="['max-w-2xl px-8 py-4 rounded-lg shadow-md', isDark ? 'bg-gray-800' : 'bg-white']">
    <!-- Header with date and category -->
    <div v-if="showHeader && (date || category)" class="flex items-center justify-between">
      <span
        v-if="date"
        :class="['text-sm font-light', isDark ? 'text-text-secondary' : 'text-gray-600']"
      >
        {{ date }}
      </span>
      <a
        v-if="category"
        :class="[
          'px-3 py-1 text-sm font-bold text-gray-100 transition-colors duration-300 transform rounded cursor-pointer',
          categoryColor
        ]"
        tabindex="0"
        role="button"
        @click="handleCategoryClick"
      >
        {{ category }}
      </a>
    </div>

    <!-- Title and description or slot content -->
    <div class="mt-2">
      <slot name="content">
        <a
          v-if="title"
          :href="readMoreUrl"
          :class="[
            'text-xl font-bold hover:underline',
            isDark ? 'text-white hover:text-gray-200' : 'text-gray-700 hover:text-gray-600'
          ]"
          tabindex="0"
          role="link"
          @click="handleTitleClick"
        >
          {{ title }}
        </a>
        <p
          v-if="description"
          :class="['mt-2', isDark ? 'text-text-secondary' : 'text-gray-600']"
        >
          {{ description }}
        </p>
      </slot>
    </div>

    <!-- Footer with read more and author -->
    <div v-if="showReadMore || authorName" class="flex items-center justify-between mt-4">
      <a
        v-if="showReadMore"
        :href="readMoreUrl"
        :class="[
          'hover:underline',
          isDark ? 'text-blue-400' : 'text-blue-600'
        ]"
        tabindex="0"
        role="link"
        @click="handleReadMoreClick"
      >
        <slot name="footer-left">Read more</slot>
      </a>
      <div v-else></div>

      <div v-if="authorName" class="flex items-center">
        <img
          v-if="authorAvatar"
          class="hidden object-cover w-10 h-10 mx-4 rounded-full sm:block"
          :src="authorAvatar"
          :alt="authorName"
        >
        <a
          :href="authorUrl"
          :class="[
            'font-bold cursor-pointer',
            isDark ? 'text-gray-200' : 'text-gray-700'
          ]"
          tabindex="0"
          role="link"
          @click="handleAuthorClick"
        >
          {{ authorName }}
        </a>
      </div>

      <slot name="footer-right"></slot>
    </div>
  </div>
</template>

