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
  logIn: () => void;
  logOut: () => void;
  /**
  The access token for the API, or null when there is no session.
  */
  token: () => Promise<string | null>;
}

const loggedOut = (): AuthSession => ({
  available: false,
  isAuthenticated: computed(() => false),
  name: computed(() => absent),
  logIn: () => {},
  logOut: () => {},
  token: async () => absent,
});

/**
Must be called from a component's setup, because the Auth0 plugin is read off
the active instance. Anywhere else it answers a logged-out session.
*/
export function useAuthSession(): AuthSession {
  const useAuth0 = auth0Hook();
  if (!useAuth0) {return loggedOut();}

  let auth;
  try {
    auth = useAuth0();
  } catch {
    return loggedOut();
  }

  return {
    available: true,
    isAuthenticated: computed(() => Boolean(auth.isAuthenticated.value)),
    name: computed(() => auth.user.value?.name ?? auth.user.value?.email ?? absent),
    logIn: () => auth.loginWithRedirect(),
    logOut: () => auth.logout({ logoutParams: { returnTo: globalThis.location.origin } }),
    token: async () => {
      try {
        return await auth.getAccessTokenSilently();
      } catch {
        // A session that cannot be refreshed is a logged-out one. The caller
        // falls back to the anonymous path rather than failing the request.
        return absent;
      }
    },
  };
}
