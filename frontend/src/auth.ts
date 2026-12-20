import type { App } from 'vue';
import type { Auth0VueClientOptions } from '@auth0/auth0-vue';

/**
Auth0 holds the account. QUIZ-134.

The tenant is configuration, not code: a checkout with no `.env` must still
run the site, because the anonymous path is the whole product for anyone who
never logs in. Every function here is safe to call with nothing configured,
and answers "there is no account" rather than throwing.
*/
const configuredDomain = import.meta.env.VITE_AUTH0_DOMAIN ?? '';
const domain = configuredDomain.trim();
const configuredClientId = import.meta.env.VITE_AUTH0_CLIENT_ID ?? '';
const clientId = configuredClientId.trim();

/**
The API the access token is minted for. Without it Auth0 issues an opaque
token that a server cannot verify, so QUIZ-135 needs this set to trust
anything.
*/
const configuredAudience = import.meta.env.VITE_AUTH0_AUDIENCE ?? '';
const audience = configuredAudience.trim();

/**
True when a tenant is configured. False leaves the site anonymous-only.
*/
export const isAuth0Configured = (): boolean => {
  const hasDomain = Boolean(domain);
  const hasClientId = Boolean(clientId);
  return hasDomain && hasClientId;
};

export const auth0Audience = (): string => audience;

/**
The shape `auth-session.ts` uses. Narrower than the SDK's, on purpose.
*/
export type Auth0Vue = {
  isAuthenticated: { value: boolean };
  user: { value: { name?: string; email?: string; sub?: string } | undefined };
  loginWithRedirect: (options?: { appState?: { target?: string } }) => Promise<void>;
  logout: (options: { logoutParams: { returnTo: string } }) => void;
  getAccessTokenSilently: () => Promise<string>;
};

/**
The SDK's composable, once the plugin is installed. Undefined until then, and
undefined forever when no tenant is configured.

It is set by `didInstallAuth0`, which `mountAfterAuth0` awaits before mounting,
so no component's setup can run while this is still resolving.
*/
const auth0State: { useAuth0Hook?: () => Auth0Vue } = {};

export const auth0Hook = (): (() => Auth0Vue) | undefined => auth0State.useAuth0Hook;

/**
Registers the Auth0 plugin, or does nothing.

The SDK is imported dynamically so a deployment with no tenant never
downloads it, and a broken tenant cannot stop the app from mounting: a
failure here leaves the site anonymous rather than blank.
*/
export async function didInstallAuth0(app: App): Promise<boolean> {
  if (!isAuth0Configured()) {return false;}

  try {
    const { createAuth0, useAuth0 } = await import('@auth0/auth0-vue');
    const auth0Options: Auth0VueClientOptions = {
      domain,
      clientId,
      authorizationParams: {
        redirect_uri: globalThis.location.origin,
        ...(audience && { audience }),
      },
      // The sitting outlives the tab it started in, and a player who comes
      // back to a bookmark must not be logged out by a page reload.
      useRefreshTokens: true,
      cacheLocation: 'localstorage',
    };
    const auth0Plugin = createAuth0(auth0Options);
    app.use(auth0Plugin);
    auth0State.useAuth0Hook = useAuth0 as unknown as () => Auth0Vue;
    return true;
  } catch {
    auth0State.useAuth0Hook = undefined;
    return false;
  }
}

/**
Installs the Auth0 plugin, then mounts the app whether or not that worked.

QUIZ-922. `main.ts` calls this and must not await the install at its top level.
The built SDK chunk imports the entry chunk, so a top-level await on the import
waits for itself, and the app never mounts.
*/
export async function mountAfterAuth0(app: App, container: string): Promise<void> {
  try {
    await didInstallAuth0(app);
  } finally {
    app.mount(container);
  }
}

/**
Test seam: stands a session in for the SDK, or clears it with null.
*/
export function setAuth0Hook(hook: (() => Auth0Vue) | null): void {
  auth0State.useAuth0Hook = hook ?? undefined;
}
