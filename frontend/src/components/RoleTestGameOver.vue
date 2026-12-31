<script setup lang="ts">
import { ref } from 'vue';
import { useAuthSession } from '../auth-session';

const { roleName } = defineProps<{
  finalMmr: number;
  roleName: string;
}>();

/**
QUIZ-1009. The results screen of every role test. The three copies differed
only in the role name, so a fix reached one of them.

QUIZ-137. The account is asked for here because this is the only moment the
visitor has something to lose. Asking before the test trades a score nobody
has yet for a sign-up form.

The score renders above this. Declining is one click and is not asked again
in this sitting, and a player who is already logged in never sees it.
*/
const session = useAuthSession();
const declined = ref(false);

/**
The rating this sitting earns for the whole role, not for one bank. QUIZ-132.

The bands match the four tiers the branch banks are written to, so a player
who reads "Senior <role>" here and "Senior" on a branch node is
being told the same thing twice rather than two different things.
*/
const getRankName = (mmr: number): string => {
  if (mmr < 2000) {return `Aspiring ${roleName}`;}
  if (mmr < 2500) {return `Junior ${roleName}`;}
  if (mmr < 3000) {return roleName;}
  if (mmr < 3500) {return `Senior ${roleName}`;}
  if (mmr < 4000) {return `Staff ${roleName}`;}
  return `🏆 Principal ${roleName}`;
};
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the {{ roleName }} Test by answering 10 questions across the whole role!</p>

    <div class="my-8 p-6 max-w-md mx-auto bg-surface border border-border rounded-xl">
      <p class="text-base text-text-secondary mb-2">Your rating:</p>
      <p class="text-5xl text-accent font-bold tabular-nums my-2">{{ finalMmr }}</p>
      <p
        class="text-2xl font-bold mt-2"
        :class="{
          'text-incorrect': finalMmr < 2000,
          'text-rose-text': finalMmr >= 2000 && finalMmr < 2500,
          'text-amber': finalMmr >= 2500 && finalMmr < 3000,
          'text-accent': finalMmr >= 3000 && finalMmr < 4000,
          'text-rose': finalMmr >= 4000
        }"
      >
        {{ getRankName(finalMmr) }}
      </p>
    </div>

    <div
      v-if="session.available && !session.isAuthenticated.value && !declined"
      class="keep-result"
    >
      <p class="keep-result__ask">Keep this result?</p>
      <p class="keep-result__why">
        An account carries your rating to any browser. Without one it stays on this device
        until you clear it.
      </p>
      <div class="keep-result__actions">
        <button id="keep-result" type="button" class="keep-result__yes" @click="session.logIn()">
          Create an account or log in
        </button>
        <button id="decline-account" type="button" class="keep-result__no" @click="declined = true">
          Not now
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.keep-result {
  max-width: 28rem;
  margin: 0 auto;
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  background: var(--color-surface);
  text-align: center;
}

.keep-result__ask {
  font-family: var(--font-heading, inherit);
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.keep-result__why {
  margin-top: 0.5rem;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}

.keep-result__actions {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 1.25rem;
}

.keep-result__yes {
  padding: 0.75rem 1.5rem;
  font-weight: 600;
  color: white;
  background: var(--color-accent);
  border: none;
  border-radius: 0.75rem;
  cursor: pointer;
}

.keep-result__yes:hover {
  background: var(--color-accent-hover);
}

/* The decline is deliberately quiet but not hidden: the anonymous path is a
   whole path, and a player must be able to leave without hunting for the exit. */
.keep-result__no {
  padding: 0.5rem;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  background: none;
  border: none;
  cursor: pointer;
  text-decoration: underline;
}

.keep-result__no:hover {
  color: var(--color-text-primary);
}
</style>
