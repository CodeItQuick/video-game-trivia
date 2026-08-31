import { describe, it, expect, vi } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import Main from '../../src/pages/GamePage.vue';

// Stub every child so tests only exercise Main.vue's own state machine.
// Each stub declares the same emits as its real counterpart so we can
// trigger them from test code.
vi.mock('../../src/features/lobby/GameLobby.vue', () => ({
  default: {
    name: 'GameLobby',
    props: ['gameInstance', 'hostAddress'],
    emits: ['gameCreated'],
    template: '<div data-testid="game-lobby" />',
  },
}));

vi.mock('../../src/features/gameplay/GamePlay.vue', () => ({
  default: {
    name: 'GamePlay',
    props: ['sessionId', 'hostAddress', 'questionerType'],
    emits: ['gameOver'],
    template: '<div data-testid="game-play" />',
  },
}));

vi.mock('../../src/features/game-over/GameOver.vue', () => ({
  default: {
    name: 'GameOver',
    props: ['finalMmr', 'sessionId', 'hostAddress', 'questionerType'],
    emits: ['restart'],
    template: '<div data-testid="game-over" />',
  },
}));

vi.mock('../../src/features/user-profile/UserProfile.vue', () => ({
  default: {
    name: 'UserProfile',
    emits: ['back'],
    template: '<div data-testid="user-profile" />',
  },
}));

vi.mock('../../src/components/Navbar.vue', () => ({
  default: {
    name: 'Navbar',
    props: ['items', 'activeItem'],
    emits: ['itemClick'],
    template: '<nav data-testid="navbar" />',
  },
}));

// ---------------------------------------------------------------------------

const mountMain = () => mount(Main, { props: { msg: 'Developer Knowledge Quiz', hostAddress: 'http://localhost:3000' } });

// ---------------------------------------------------------------------------
// Initial state
// ---------------------------------------------------------------------------

describe('Main - initial state', () => {
  it('shows GameLobby on first render', () => {
    const wrapper = mountMain();
    expect(wrapper.findComponent({ name: 'GameLobby' }).exists()).toBe(true);
  });

  it('does not show GamePlay on first render', () => {
    const wrapper = mountMain();
    expect(wrapper.findComponent({ name: 'GamePlay' }).exists()).toBe(false);
  });

  it('does not show GameOver on first render', () => {
    const wrapper = mountMain();
    expect(wrapper.findComponent({ name: 'GameOver' }).exists()).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// GameLobby emits gameCreated  =>  GamePlay. QUIZ-144 removed the name screen
// that used to sit between them.
// ---------------------------------------------------------------------------

describe('Main - game created goes straight to GamePlay', () => {
  it('hides GameLobby and shows GamePlay after gameCreated fires', async () => {
    const wrapper = mountMain();
    await wrapper.findComponent({ name: 'GameLobby' }).vm.$emit('gameCreated', 'session-42', 'developer');
    await flushPromises();

    expect(wrapper.findComponent({ name: 'GameLobby' }).exists()).toBe(false);
    expect(wrapper.findComponent({ name: 'GamePlay' }).exists()).toBe(true);
  });

  it('asks for nothing in between, because nothing is collected', async () => {
    const wrapper = mountMain();
    await wrapper.findComponent({ name: 'GameLobby' }).vm.$emit('gameCreated', 'session-42', 'developer');
    await flushPromises();

    expect(wrapper.find('form').exists()).toBe(false);
  });

  it('passes the sessionId from gameCreated down to GamePlay', async () => {
    const wrapper = mountMain();
    await wrapper.findComponent({ name: 'GameLobby' }).vm.$emit('gameCreated', 'session-42', 'developer');
    await flushPromises();

    expect(wrapper.findComponent({ name: 'GamePlay' }).props('sessionId')).toBe('session-42');
  });

  it('passes questionerType developer down to GamePlay', async () => {
    const wrapper = mountMain();
    await wrapper.findComponent({ name: 'GameLobby' }).vm.$emit('gameCreated', 'session-42', 'developer');
    await flushPromises();

    expect(wrapper.findComponent({ name: 'GamePlay' }).props('questionerType')).toBe('developer');
  });

  it('passes questionerType mbti down to GamePlay', async () => {
    const wrapper = mountMain();
    await wrapper.findComponent({ name: 'GameLobby' }).vm.$emit('gameCreated', 'session-99', 'mbti');
    await flushPromises();

    expect(wrapper.findComponent({ name: 'GamePlay' }).props('questionerType')).toBe('mbti');
  });
});

// ---------------------------------------------------------------------------
// GamePlay emits gameOver  =>  GameOver
// ---------------------------------------------------------------------------

describe('Main - game over transitions to GameOver', () => {
  const advanceToGamePlay = async (wrapper: ReturnType<typeof mountMain>) => {
    await wrapper.findComponent({ name: 'GameLobby' }).vm.$emit('gameCreated', 'session-42', 'developer');
    await flushPromises();
  };

  it('hides GamePlay and shows GameOver after gameOver fires', async () => {
    const wrapper = mountMain();
    await advanceToGamePlay(wrapper);
    await wrapper.findComponent({ name: 'GamePlay' }).vm.$emit('gameOver', 3500);
    await flushPromises();

    expect(wrapper.findComponent({ name: 'GamePlay' }).exists()).toBe(false);
    expect(wrapper.findComponent({ name: 'GameOver' }).exists()).toBe(true);
  });

  it('passes the final MMR to GameOver as finalMmr', async () => {
    const wrapper = mountMain();
    await advanceToGamePlay(wrapper);
    await wrapper.findComponent({ name: 'GamePlay' }).vm.$emit('gameOver', 3500);
    await flushPromises();

    expect(wrapper.findComponent({ name: 'GameOver' }).props('finalMmr')).toBe(3500);
  });

  it('passes the sessionId through to GameOver', async () => {
    const wrapper = mountMain();
    await advanceToGamePlay(wrapper);
    await wrapper.findComponent({ name: 'GamePlay' }).vm.$emit('gameOver', 3500);
    await flushPromises();

    expect(wrapper.findComponent({ name: 'GameOver' }).props('sessionId')).toBe('session-42');
  });

  it('passes the questionerType through to GameOver', async () => {
    const wrapper = mountMain();
    await advanceToGamePlay(wrapper);
    await wrapper.findComponent({ name: 'GamePlay' }).vm.$emit('gameOver', 3500);
    await flushPromises();

    expect(wrapper.findComponent({ name: 'GameOver' }).props('questionerType')).toBe('developer');
  });
});

// ---------------------------------------------------------------------------
// GameOver emits restart  =>  back to GameLobby
// ---------------------------------------------------------------------------

describe('Main - restart returns to GameLobby', () => {
  const advanceToGameOver = async (wrapper: ReturnType<typeof mountMain>) => {
    await wrapper.findComponent({ name: 'GameLobby' }).vm.$emit('gameCreated', 'session-42', 'developer');
    await flushPromises();
    await wrapper.findComponent({ name: 'GamePlay' }).vm.$emit('gameOver', 3500);
    await flushPromises();
  };

  it('shows GameLobby again after restart fires', async () => {
    const wrapper = mountMain();
    await advanceToGameOver(wrapper);
    await wrapper.findComponent({ name: 'GameOver' }).vm.$emit('restart');
    await flushPromises();

    expect(wrapper.findComponent({ name: 'GameLobby' }).exists()).toBe(true);
  });

  it('hides GameOver after restart fires', async () => {
    const wrapper = mountMain();
    await advanceToGameOver(wrapper);
    await wrapper.findComponent({ name: 'GameOver' }).vm.$emit('restart');
    await flushPromises();

    expect(wrapper.findComponent({ name: 'GameOver' }).exists()).toBe(false);
  });

  it('GameLobby receives gameInstance=false after restart, indicating a fresh start', async () => {
    const wrapper = mountMain();
    await advanceToGameOver(wrapper);
    await wrapper.findComponent({ name: 'GameOver' }).vm.$emit('restart');
    await flushPromises();

    expect(wrapper.findComponent({ name: 'GameLobby' }).props('gameInstance')).toBe(false);
  });

  it('a second full game flow works correctly after a restart', async () => {
    const wrapper = mountMain();
    await advanceToGameOver(wrapper);
    await wrapper.findComponent({ name: 'GameOver' }).vm.$emit('restart');
    await flushPromises();

    await wrapper.findComponent({ name: 'GameLobby' }).vm.$emit('gameCreated', 'session-2', 'mbti');
    await flushPromises();

    expect(wrapper.findComponent({ name: 'GamePlay' }).props('sessionId')).toBe('session-2');
    expect(wrapper.findComponent({ name: 'GamePlay' }).props('questionerType')).toBe('mbti');
  });
});

// ---------------------------------------------------------------------------
// Navbar active item
// ---------------------------------------------------------------------------

describe('Main - navbar active item', () => {
  it('passes developer-quiz as activeItem to Navbar on first render', () => {
    const wrapper = mountMain();
    expect(wrapper.findComponent({ name: 'Navbar' }).props('activeItem')).toBe('developer-quiz');
  });
});
