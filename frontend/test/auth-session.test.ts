import { describe, it, expect, afterEach, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent, h } from 'vue';
import { useAuthSession, type AuthSession } from '../src/auth-session';
import { setAuth0Hook, type Auth0Vue } from '../src/auth';

/**
 * QUIZ-134. A checkout with no tenant must run the site, so every function here
 * is safe to call with nothing configured and answers "no account" rather than
 * throwing.
 */
const fakeAuth = (overrides: Partial<Auth0Vue> = {}): Auth0Vue => ({
  isAuthenticated: { value: true },
  user: { value: { name: 'Alice', email: 'alice@example.com' } },
  loginWithRedirect: vi.fn(),
  logout: vi.fn(),
  getAccessTokenSilently: vi.fn().mockResolvedValue('a-token'),
  ...overrides,
});

/** The composable reads the plugin off the active instance, so it needs one. */
const sessionFrom = (): AuthSession => {
  let captured!: AuthSession;
  mount(defineComponent({
    setup() {
      captured = useAuthSession();
      return () => h('div');
    },
  }));
  return captured;
};

afterEach(() => {
  setAuth0Hook(null);
  vi.unstubAllGlobals();
});

describe('useAuthSession — with no tenant configured', () => {
  it('reports that no account is available', () => {
    expect(sessionFrom().available).toBe(false);
  });

  it('reports nobody logged in', () => {
    expect(sessionFrom().isAuthenticated.value).toBe(false);
  });

  it('has no name to show', () => {
    expect(sessionFrom().name.value).toBeNull();
  });

  it('answers no token, so a request falls back to the anonymous path', async () => {
    expect(await sessionFrom().token()).toBeNull();
  });

  it('does not throw when the log in control is somehow reached', () => {
    expect(() => sessionFrom().logIn()).not.toThrow();
  });
});

describe('useAuthSession — with a tenant and a session', () => {
  it('reports that an account is available', () => {
    setAuth0Hook(() => fakeAuth());
    expect(sessionFrom().available).toBe(true);
  });

  it('reports the logged-in player', () => {
    setAuth0Hook(() => fakeAuth());
    expect(sessionFrom().isAuthenticated.value).toBe(true);
  });

  it('prefers the name Auth0 holds', () => {
    setAuth0Hook(() => fakeAuth());
    expect(sessionFrom().name.value).toBe('Alice');
  });

  it('falls back to the email when there is no name', () => {
    setAuth0Hook(() => fakeAuth({ user: { value: { email: 'alice@example.com' } } }));
    expect(sessionFrom().name.value).toBe('alice@example.com');
  });

  it('answers the access token', async () => {
    setAuth0Hook(() => fakeAuth());
    expect(await sessionFrom().token()).toBe('a-token');
  });

  it('answers no token when the session cannot be refreshed', async () => {
    setAuth0Hook(() => fakeAuth({
      getAccessTokenSilently: vi.fn().mockRejectedValue(new Error('login required')),
    }));
    expect(await sessionFrom().token()).toBeNull();
  });

  it('reports nobody logged in when the plugin throws', () => {
    setAuth0Hook(() => {
      throw new Error('plugin not installed');
    });
    expect(sessionFrom().available).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Sending the token with a request — QUIZ-135
// ---------------------------------------------------------------------------

describe('startQuiz — carrying the account to the server', () => {
  it('sends no Authorization header when nobody is logged in', async () => {
    const { startQuiz } = await import('../src/start-quiz');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ gameInstanceMade: true, sessionId: 's-1' }),
    }));

    await startQuiz('http://host', 'security');

    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('/api/'));
  });

  it('sends the bearer token when there is a session', async () => {
    const { startQuiz } = await import('../src/start-quiz');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ gameInstanceMade: true, sessionId: 's-1' }),
    }));

    await startQuiz('http://host', 'security', [], 'a-token');

    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      expect.stringContaining('/api/'),
      { headers: { Authorization: 'Bearer a-token' } },
    );
  });
});
