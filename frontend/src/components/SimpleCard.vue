<script setup lang="ts">
interface Properties {
  title?: string;
  description?: string;
  date?: string;
  category?: string;
  categoryColor?: string;
  readMoreUrl?: string;
  authorName?: string;
  authorAvatar?: string;
  authorUrl?: string;
  showReadMore?: boolean;
  showHeader?: boolean;
}

const {
  title = '',
  description = '',
  date = '',
  category = '',
  categoryColor = 'bg-text-secondary hover:bg-text-primary',
  readMoreUrl = '#',
  authorName = '',
  authorAvatar = '',
  authorUrl = '#',
  showReadMore = true,
  showHeader = true
} = defineProps<Properties>();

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
  <div class="max-w-2xl px-8 py-4 rounded-lg shadow-md bg-surface">
    <!-- Header with date and category -->
    <div v-if="showHeader && (date || category)" class="flex items-center justify-between">
      <span
        v-if="date"
        class="text-sm font-light text-text-secondary"
      >
        {{ date }}
      </span>
      <a
        v-if="category"
        :class="[
          'px-3 py-1 text-sm font-bold text-white transition-colors duration-300 transform rounded cursor-pointer',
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
            'text-text-primary hover:text-text-secondary'
          ]"
          tabindex="0"
          role="link"
          @click="handleTitleClick"
        >
          {{ title }}
        </a>
        <p
          v-if="description"
          class="mt-2 text-text-secondary"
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
          'text-sage-text'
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
            'text-text-primary'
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

