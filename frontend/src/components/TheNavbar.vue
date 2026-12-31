<script setup lang="ts">
import { useAuthSession } from '../auth-session';
import { didDeleteAccount } from '../delete-account';

interface NavItem {
  id: string;
  label: string;
}

interface Properties {
  items: NavItem[];
  activeItem?: string;
  /**
  Where the API lives, so the account can be deleted. QUIZ-138.
  */
  hostAddress?: string;
}

const { items, activeItem = '', hostAddress = '' } = defineProps<Properties>();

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
QUIZ-138. Deleting is irreversible and cannot be undone by logging back in,
so it asks first. A browser dialog rather than a modal: this is one
destructive action on one screen, and a modal would be more code than the
thing it guards.
*/
const removeAccount = async () => {
  if (!globalThis.confirm('Delete your account and every result kept against it? This cannot be undone.')) {return;}

  const token = await session.token();
  const deleted = await didDeleteAccount(hostAddress, token);
  if (deleted) {session.logOut();}
};
</script>

<template>
  <nav class="bg-surface border-b border-border">
    <div class="container flex items-center justify-center flex-wrap gap-y-1 px-4 py-3 sm:p-6 mx-auto text-sm sm:text-base text-text-secondary capitalize">
      <button
        v-for="item in items"
        :key="item.id"
        type="button"
        :aria-current="activeItem === item.id ? 'page' : undefined"
        :class="[
          'transition-colors duration-300 transform mx-1 sm:mx-6 whitespace-nowrap',
          'border-b-2',
          activeItem === item.id
            ? 'text-text-primary border-accent'
            : 'border-transparent hover:text-text-primary hover:border-accent'
        ]"
        @click="handleClick(item)"
      >
        <span>{{ item.label }}</span>
      </button>

      <!-- QUIZ-1171. A link, because it opens a page with an address of its own. -->
      <a
        id="nav-mistakes"
        href="?mistakes"
        :aria-current="activeItem === 'mistakes' ? 'page' : undefined"
        class="transition-colors duration-300 transform mx-1 sm:mx-6 whitespace-nowrap border-b-2 hover:text-text-primary hover:border-accent"
        :class="activeItem === 'mistakes' ? 'text-text-primary border-accent' : 'border-transparent'"
      >Mistakes</a>

      <template v-if="session.available">
        <span
          v-if="session.isAuthenticated.value"
          class="mx-1 sm:mx-6 whitespace-nowrap text-text-primary"
          data-testid="account-name"
        >{{ session.name.value }}</span>

        <button
          v-if="session.isAuthenticated.value"
          id="delete-account"
          type="button"
          class="transition-colors duration-300 transform mx-1 sm:mx-6 whitespace-nowrap text-sm underline border-b-2 border-transparent hover:text-text-primary"
          @click="removeAccount"
        >
          Delete account
        </button>

        <button
          v-if="session.isAuthenticated.value"
          id="log-out"
          type="button"
          class="transition-colors duration-300 transform mx-1 sm:mx-6 whitespace-nowrap border-b-2 border-transparent hover:text-text-primary hover:border-accent"
          @click="session.logOut()"
        >
          Log out
        </button>

        <button
          v-else
          id="log-in"
          type="button"
          class="transition-colors duration-300 transform mx-1 sm:mx-6 whitespace-nowrap border-b-2 border-transparent hover:text-text-primary hover:border-accent"
          @click="session.logIn()"
        >
          Log in
        </button>
      </template>
    </div>
  </nav>
</template>

