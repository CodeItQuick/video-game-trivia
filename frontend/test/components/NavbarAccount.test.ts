import { describe, it, expect, afterEach, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import Navbar from '../../src/components/Navbar.vue';
import { setAuth0Hook, type Auth0Vue } from '../../src/auth';

/** QUIZ-134. The one control that is on every screen. */
const ITEMS = [{ id: 'developer-quiz', label: 'Developer Quizzes' }];

const mountNavbar = () => mount(Navbar, { props: { items: ITEMS, activeItem: 'developer-quiz' } });

const fakeAuth = (overrides: Partial<Auth0Vue> = {}): Auth0Vue => ({
  isAuthenticated: { value: true },
  user: { value: { name: 'Alice' } },
  loginWithRedirect: vi.fn(),
  logout: vi.fn(),
  getAccessTokenSilently: vi.fn().mockResolvedValue('a-token'),
  ...overrides,
});

afterEach(() => setAuth0Hook(null));

describe('Navbar – with no tenant configured', () => {
  it('offers no log in control, because there is nothing to log in to', () => {
    expect(mountNavbar().find('#log-in').exists()).toBe(false);
  });

  it('still renders the navigation it always did', () => {
    expect(mountNavbar().text()).toContain('Developer Quizzes');
  });
});

describe('Navbar – logged out', () => {
  it('offers a log in control', () => {
    setAuth0Hook(() => fakeAuth({ isAuthenticated: { value: false }, user: { value: undefined } }));

    expect(mountNavbar().find('#log-in').text()).toBe('Log in');
  });

  it('sends the player to Auth0 when it is clicked', async () => {
    const auth = fakeAuth({ isAuthenticated: { value: false }, user: { value: undefined } });
    setAuth0Hook(() => auth);

    await mountNavbar().find('#log-in').trigger('click');

    expect(auth.loginWithRedirect).toHaveBeenCalledOnce();
  });

  it('shows no account name', () => {
    setAuth0Hook(() => fakeAuth({ isAuthenticated: { value: false }, user: { value: undefined } }));

    expect(mountNavbar().find('[data-testid="account-name"]').exists()).toBe(false);
  });
});

describe('Navbar – logged in', () => {
  it('shows the account name', () => {
    setAuth0Hook(() => fakeAuth());

    expect(mountNavbar().find('[data-testid="account-name"]').text()).toBe('Alice');
  });

  it('offers a log out control instead of a log in one', () => {
    setAuth0Hook(() => fakeAuth());
    const wrapper = mountNavbar();

    expect(wrapper.find('#log-out').exists()).toBe(true);
    expect(wrapper.find('#log-in').exists()).toBe(false);
  });

  it('returns the player to the site when they log out', async () => {
    const auth = fakeAuth();
    setAuth0Hook(() => auth);

    await mountNavbar().find('#log-out').trigger('click');

    expect(auth.logout).toHaveBeenCalledWith({
      logoutParams: { returnTo: window.location.origin },
    });
  });
});
