<script setup lang="ts">
import { useAuthSession } from '../auth-session';
import { didDeleteAccount } from '../delete-account';
import { SITE_TITLE } from '../page-title';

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
  <nav class="bg-bg border-b border-border">
    <!-- QUIZ-1393. The site name, then the links. On a phone the links take a row of their own. -->
    <div class="navbar">
      <a
        href="/"
        class="navbar__site"
      >{{ SITE_TITLE }}</a>

      <div class="navbar__links">
        <button
          v-for="item in items"
          :key="item.id"
          type="button"
          class="navbar__link"
          :aria-current="activeItem === item.id ? 'page' : undefined"
          @click="handleClick(item)"
        >
          {{ item.label }}
        </button>

        <!-- QUIZ-1171. A link, because it opens a page with an address of its own. -->
        <a
          id="nav-mistakes"
          href="?mistakes"
          class="navbar__link"
          :aria-current="activeItem === 'mistakes' ? 'page' : undefined"
        >Mistakes</a>

        <template v-if="session.available">
          <span
            v-if="session.isAuthenticated.value"
            class="whitespace-nowrap"
            data-testid="account-name"
          >{{ session.name.value }}</span>

          <button
            v-if="session.isAuthenticated.value"
            id="delete-account"
            type="button"
            class="navbar__link"
            @click="removeAccount"
          >
            Delete account
          </button>

          <button
            v-if="session.isAuthenticated.value"
            id="log-out"
            type="button"
            class="navbar__link"
            @click="session.logOut()"
          >
            Log out
          </button>

          <button
            v-else
            id="log-in"
            type="button"
            class="navbar__link"
            @click="session.logIn()"
          >
            Log in
          </button>
        </template>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  column-gap: 28px;
  max-width: 1208px;
  margin: 0 auto;
  padding: 0 24px;
}

.navbar__links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: 28px;
  font-size: var(--type-sm);
}

/* 44 px high for a finger. */
.navbar__site,
.navbar__link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  white-space: nowrap;
}

.navbar__site {
  font-size: 1.125rem;
  font-weight: 700;
}

/* The line says which page is open, and shows on hover. */
.navbar__link:hover,
.navbar__link[aria-current] {
  text-decoration: underline 2px;
  text-underline-offset: 8px;
}

/* The AppButton ring, drawn closer so the edge of a phone does not cut it. */
.navbar__site:focus-visible,
.navbar__link:focus-visible {
  outline: 3px solid var(--color-accent-hover);
  outline-offset: 0;
}

@media (min-width: 640px) {
  .navbar {
    padding-block: 14px;
  }

  .navbar__links {
    font-size: var(--type-base);
  }
}
</style>
