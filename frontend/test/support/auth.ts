import { vi } from 'vitest';
import type { Auth0Vue } from '../../src/auth';

/**
A stand-in for the Auth0 plugin, logged in as Alice. Hand it to
`setAuth0Hook`, and call `setAuth0Hook(null)` in `afterEach`.
*/
export const fakeAuth = (overrides: Partial<Auth0Vue> = {}): Auth0Vue => {
  const alice = { name: 'Alice', email: 'alice@example.com' };
  const getAccessTokenSilently = vi.fn();
  getAccessTokenSilently.mockResolvedValue('a-token');
  const loginWithRedirect = vi.fn();
  const logout = vi.fn();
  const auth = {
    isAuthenticated: { value: true },
    user: { value: alice },
    loginWithRedirect,
    logout,
    getAccessTokenSilently,
    ...overrides,
  };
  return auth;
};

/**
The overrides that make `fakeAuth` a visitor who is not logged in.
*/
export const LOGGED_OUT: Partial<Auth0Vue> = {
  isAuthenticated: { value: false },
  user: { value: undefined },
};

/**
An Auth0 hook that answers a fresh logged-out `fakeAuth` on each call.
*/
export const loggedOutAuth = () => fakeAuth(LOGGED_OUT);

/**
A login that Auth0 can no longer refresh. Its getAccessTokenSilently rejects,
so the page shows a login and has no token. QUIZ-953, QUIZ-961.
*/
export const expiredAuth = (): Auth0Vue => {
  const getAccessTokenSilently = vi.fn();
  getAccessTokenSilently.mockRejectedValue(new Error('login_required'));
  return fakeAuth({ getAccessTokenSilently });
};
