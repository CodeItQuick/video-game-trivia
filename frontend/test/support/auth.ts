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
  return {
    isAuthenticated: { value: true },
    user: { value: alice },
    loginWithRedirect: vi.fn(),
    logout: vi.fn(),
    getAccessTokenSilently,
    ...overrides,
  };
};

/**
The overrides that make `fakeAuth` a visitor who is not logged in.
*/
export const LOGGED_OUT: Partial<Auth0Vue> = {
  isAuthenticated: { value: false },
  user: { value: undefined },
};
