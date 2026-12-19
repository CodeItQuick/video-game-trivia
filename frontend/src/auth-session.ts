import { computed, type ComputedRef } from 'vue';
import { auth0Hook } from './auth';
import absentValues from './absent.json';

const { absent } = absentValues;

/**
What the app needs to know about who is logged in. QUIZ-134.

`useAuth0` throws when the plugin was never installed, which is the normal
state of a checkout with no tenant. Every caller would then need the same
try/catch, so it lives here once and answers a logged-out session instead.
*/
export interface AuthSession {
  /**
  False when no tenant is configured. The UI hides the control entirely.
  */
  available: boolean;
  isAuthenticated: ComputedRef<boolean>;
  /**
  The name Auth0 holds, or the email, or null.
  */
  name: ComputedRef<string | null>;
  /**
  Resolves when the browser leaves for Auth0. Rejects when the login cannot start.
  */
  logIn: () => Promise<void>;
  logOut: () => void;
  /**
  The access token for the API, or null when there is no session.
  */
  token: () => Promise<string | null>;
}

const loggedOut = (): AuthSession => {
  const isAuthenticated = computed(() => false);
  const name = computed(() => absent);
  const session: AuthSession = {
    available: false,
    isAuthenticated,
    name,
    // QUIZ-974. The server can bill with no tenant here, so a login that
    // cannot start rejects, and the caller says so instead of waiting.
    logIn: async () => {
      throw new Error('No Auth0 tenant is configured');
    },
    logOut: () => {},
    token: async () => absent,
  };
  return session;
};

/**
Must be called from a component's setup, because the Auth0 plugin is read off
the active instance. Anywhere else it answers a logged-out session.
*/
export function useAuthSession(): AuthSession {
  const useAuth0 = auth0Hook();
  if (!useAuth0) {
    const anonymousSession = loggedOut();
    return anonymousSession;
  }

  let auth;
  try {
    auth = useAuth0();
  } catch {
    const anonymousSession = loggedOut();
    return anonymousSession;
  }

  const isAuthenticated = computed(() => {
    const hasSession = Boolean(auth.isAuthenticated.value);
    return hasSession;
  });
  const name = computed(() => auth.user.value?.name ?? auth.user.value?.email ?? absent);
  const session: AuthSession = {
    available: true,
    isAuthenticated,
    name,
    // QUIZ-1005. Auth0 returns to the bare origin, and the SDK restores the
    // address from appState.target, so a lesson login comes back to the lesson.
    logIn: () => {
      const target = globalThis.location.pathname + globalThis.location.search;
      return auth.loginWithRedirect({ appState: { target } });
    },
    logOut: () => auth.logout({ logoutParams: { returnTo: globalThis.location.origin } }),
    token: async () => {
      try {
        const accessToken = await auth.getAccessTokenSilently();
        return accessToken;
      } catch {
        // A session that cannot be refreshed is a logged-out one. The caller
        // falls back to the anonymous path rather than failing the request.
        return absent;
      }
    },
  };
  return session;
}
