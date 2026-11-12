<script setup lang="ts">
import { useAuthSession } from '../auth-session';
import { deleteAccount } from '../delete-account';

interface NavItem {
  id: string;
  label: string;
  icon?: string;
}

interface Props {
  items: NavItem[];
  activeItem?: string;
  isDark?: boolean;
  /** Where the API lives, so the account can be deleted. QUIZ-138. */
  hostAddress?: string;
}

const props = withDefaults(defineProps<Props>(), {
  activeItem: '',
  isDark: false,
  hostAddress: ''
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

// QUIZ-134. The account control sits here because it is the one thing on every
// screen. It renders nothing when no tenant is configured, so the anonymous
// site is unchanged rather than showing a button that cannot work.
const session = useAuthSession();

/**
 * QUIZ-138. Deleting is irreversible and cannot be undone by logging back in,
 * so it asks first. A browser dialog rather than a modal: this is one
 * destructive action on one screen, and a modal would be more code than the
 * thing it guards.
 */
const removeAccount = async () => {
  if (!window.confirm('Delete your account and every result kept against it? This cannot be undone.')) return;

  const deleted = await deleteAccount(props.hostAddress, await session.token());
  if (deleted) session.logOut();
};
</script>

<template>
  <nav :class="['bg-surface border-b border-border', isDark ? 'dark' : '']">
    <div class="container flex items-center justify-center-safe px-4 py-3 sm:p-6 mx-auto overflow-x-auto text-sm sm:text-base text-gray-600 capitalize dark:text-gray-300">
      <button
        v-for="item in items"
        :key="item.id"
        type="button"
        :aria-current="activeItem === item.id ? 'page' : undefined"
        @click="handleClick(item)"
        :class="[
          'transition-colors duration-300 transform mx-1.5 sm:mx-6 whitespace-nowrap',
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

      <template v-if="session.available">
        <span
          v-if="session.isAuthenticated.value"
          class="mx-1.5 sm:mx-6 whitespace-nowrap text-gray-800 dark:text-gray-200"
          data-testid="account-name"
        >{{ session.name.value }}</span>

        <button
          v-if="session.isAuthenticated.value"
          type="button"
          id="delete-account"
          class="transition-colors duration-300 transform mx-1.5 sm:mx-6 whitespace-nowrap text-sm underline border-b-2 border-transparent hover:text-gray-800 dark:hover:text-gray-200"
          @click="removeAccount"
        >
          Delete account
        </button>

        <button
          v-if="session.isAuthenticated.value"
          type="button"
          id="log-out"
          class="transition-colors duration-300 transform mx-1.5 sm:mx-6 whitespace-nowrap border-b-2 border-transparent hover:text-gray-800 dark:hover:text-gray-200 hover:border-sage"
          @click="session.logOut()"
        >
          Log out
        </button>

        <button
          v-else
          type="button"
          id="log-in"
          class="transition-colors duration-300 transform mx-1.5 sm:mx-6 whitespace-nowrap border-b-2 border-transparent hover:text-gray-800 dark:hover:text-gray-200 hover:border-sage"
          @click="session.logIn()"
        >
          Log in
        </button>
      </template>
    </div>
  </nav>
</template>

