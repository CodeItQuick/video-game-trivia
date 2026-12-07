import { afterEach, describe, it, expect, vi } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import Main from '../../src/pages/GamePage.vue';
import { startQuiz } from '../../src/start-quiz';
import { signedOutToken } from '../fixtures/auth.json';
import { noHistoryState } from '../fixtures/browser.json';
import { startedSessionTwo, refusedStart } from '../fixtures/start-quiz.json';

// QUIZ-628. "Play again" starts through the same call a branch
// does. Mocked here, so a test says what the server answered.
vi.mock('../../src/start-quiz', () => {
  const mockedStartQuiz = vi.fn();
  return { startQuiz: mockedStartQuiz };
});

// Stub every child so tests only exercise GamePage.vue's own state machine.
// Each stub declares the same emits as its real counterpart so we can
// trigger them from test code.
vi.mock('../../src/features/role-track/RoleTrack.vue', () => ({
  default: {
    name: 'RoleTrack',
    props: ['hostAddress', 'trackId'],
    emits: ['gameCreated'],
    template: '<div data-testid="role-track" />',
  },
}));

// GamePage loads this one with defineAsyncComponent, which reads `__esModule`.
vi.mock('../../src/features/lessons/LessonPage.vue', () => ({
  __esModule: true,
  default: {
    name: 'LessonPage',
    props: ['hostAddress', 'lessonId'],
    template: '<div data-testid="lesson-page" />',
  },
}));

vi.mock('../../src/features/lessons/LessonList.vue', () => ({
  __esModule: true,
  default: {
    name: 'LessonList',
    props: ['hostAddress', 'area'],
    emits: ['gameCreated'],
    template: '<div data-testid="lesson-list" />',
  },
}));

vi.mock('../../src/features/gameplay/GamePlay.vue', () => ({
  default: {
    name: 'GamePlay',
    props: ['sessionId', 'hostAddress', 'questionerType'],
    emits: ['gameOver', 'quit'],
    template: '<div data-testid="game-play" />',
  },
}));

vi.mock('../../src/features/game-over/GameOver.vue', () => ({
  default: {
    name: 'GameOver',
    props: ['finalMmr', 'correctAnswers', 'sessionId', 'hostAddress', 'questionerType', 'topic'],
    emits: ['restart', 'replay'],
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

/**
GamePage reads `?track=` once, when it mounts. No param opens the first track.
*/
const mountMain = (search = '?track=backend-developer') => {
  globalThis.history.replaceState(noHistoryState,'', `/${search}`);
  return mount(Main, { props: { msg: 'Developer Knowledge Quiz', hostAddress: 'http://localhost:3000' } });
};

const childNamed = (wrapper: ReturnType<typeof mountMain>, name: string) => wrapper.findComponent({ name });

const isShown = (wrapper: ReturnType<typeof mountMain>, name: string) => childNamed(wrapper, name).exists();

const propertyOf = (wrapper: ReturnType<typeof mountMain>, name: string, property: string) => childNamed(wrapper, name).props(property);

/**
The track is the only way into a sitting since QUIZ-298.
*/
const startSitting = async (
  wrapper: ReturnType<typeof mountMain>,
  sessionId = 'session-42',
  questionerType = 'developer',
) => {
  await wrapper.findComponent({ name: 'RoleTrack' }).vm.$emit('gameCreated', sessionId, questionerType);
  await flushPromises();
};

const playToGameOver = async (wrapper: ReturnType<typeof mountMain>) => {
  await startSitting(wrapper);
  await wrapper.findComponent({ name: 'GamePlay' }).vm.$emit('gameOver', 3500, 7);
  await flushPromises();
};

// ---------------------------------------------------------------------------
// Initial state. QUIZ-298 made the track the page the app opens on.
// ---------------------------------------------------------------------------

describe('GamePage - initial state', () => {
  it('shows RoleTrack on first render', () => {
    const wrapper = mountMain();
    expect(isShown(wrapper, 'RoleTrack')).toBe(true);
  });

  it('does not show GamePlay on first render', () => {
    const wrapper = mountMain();
    expect(isShown(wrapper, 'GamePlay')).toBe(false);
  });

  it('does not show GameOver on first render', () => {
    const wrapper = mountMain();
    expect(isShown(wrapper, 'GameOver')).toBe(false);
  });

  it('opens the track the URL names', () => {
    const wrapper = mountMain('?track=ai-assisted-developer');
    expect(propertyOf(wrapper, 'RoleTrack', 'trackId')).toBe('ai-assisted-developer');
  });
});

describe('GamePage - lesson link', () => {
  it('shows LessonPage and not RoleTrack for ?lesson=', async () => {
    const wrapper = mountMain('?lesson=tool-selection');
    await vi.dynamicImportSettled();
    await flushPromises();

    const lessonPage = wrapper.find('[data-testid="lesson-page"]');
    expect(lessonPage.exists()).toBe(true);
    expect(isShown(wrapper, 'RoleTrack')).toBe(false);
  });
});

describe('GamePage - lesson list link', () => {
  it('shows LessonList and not RoleTrack for ?lessons=', async () => {
    const wrapper = mountMain('?lessons=agentic_coding');
    await vi.dynamicImportSettled();
    await flushPromises();

    expect(propertyOf(wrapper, 'LessonList', 'area')).toBe('agentic_coding');
    expect(isShown(wrapper, 'RoleTrack')).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// RoleTrack emits gameCreated  =>  GamePlay. QUIZ-144 removed the name screen
// that used to sit between them.
// ---------------------------------------------------------------------------

describe('GamePage - starting a branch goes straight to GamePlay', () => {
  it('hides RoleTrack and shows GamePlay after gameCreated fires', async () => {
    const wrapper = mountMain();
    await startSitting(wrapper);

    expect(isShown(wrapper, 'RoleTrack')).toBe(false);
    expect(isShown(wrapper, 'GamePlay')).toBe(true);
  });

  it('asks for nothing in between, because nothing is collected', async () => {
    const wrapper = mountMain();
    await startSitting(wrapper);

    const form = wrapper.find('form');
    expect(form.exists()).toBe(false);
  });

  it('passes the sessionId from gameCreated down to GamePlay', async () => {
    const wrapper = mountMain();
    await startSitting(wrapper);

    expect(propertyOf(wrapper, 'GamePlay', 'sessionId')).toBe('session-42');
  });

  it('passes questionerType developer down to GamePlay', async () => {
    const wrapper = mountMain();
    await startSitting(wrapper);

    expect(propertyOf(wrapper, 'GamePlay', 'questionerType')).toBe('developer');
  });

  it('passes questionerType dsa down to GamePlay', async () => {
    const wrapper = mountMain();
    await startSitting(wrapper, 'session-99', 'concurrency');

    expect(propertyOf(wrapper, 'GamePlay', 'questionerType')).toBe('concurrency');
  });

  it('carries the recycled-bank notice onto the sitting', async () => {
    const wrapper = mountMain();
    await wrapper.findComponent({ name: 'RoleTrack' })
      .vm.$emit('gameCreated', 'session-42', 'concurrency', 'You have seen these before.');
    await flushPromises();

    const recycledNotice = wrapper.find('#recycled-notice');
    expect(recycledNotice.text()).toContain('You have seen these before.');
  });
});

// ---------------------------------------------------------------------------
// GamePlay emits gameOver  =>  GameOver
// ---------------------------------------------------------------------------

describe('GamePage - game over transitions to GameOver', () => {
  it('hides GamePlay and shows GameOver after gameOver fires', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);

    expect(isShown(wrapper, 'GamePlay')).toBe(false);
    expect(isShown(wrapper, 'GameOver')).toBe(true);
  });

  it('passes the final MMR to GameOver as finalMmr', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);

    expect(propertyOf(wrapper, 'GameOver', 'finalMmr')).toBe(3500);
  });

  it('passes the right answers to GameOver as correctAnswers', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);

    expect(propertyOf(wrapper, 'GameOver', 'correctAnswers')).toBe(7);
  });

  it('passes the sessionId through to GameOver', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);

    expect(propertyOf(wrapper, 'GameOver', 'sessionId')).toBe('session-42');
  });

  it('passes the questionerType through to GameOver', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);

    expect(propertyOf(wrapper, 'GameOver', 'questionerType')).toBe('developer');
  });
});

// ---------------------------------------------------------------------------
// GameOver emits restart  =>  back to the track. QUIZ-120: the player is
// following the track, and the branch they just climbed has a new rung.
// ---------------------------------------------------------------------------

describe('GamePage - restart returns to the track', () => {
  it('shows RoleTrack again after restart fires', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);
    await wrapper.findComponent({ name: 'GameOver' }).vm.$emit('restart');
    await flushPromises();

    expect(isShown(wrapper, 'RoleTrack')).toBe(true);
  });

  it('shows RoleTrack and no GamePlay after GamePlay emits quit', async () => {
    const wrapper = mountMain();
    await startSitting(wrapper);
    await wrapper.findComponent({ name: 'GamePlay' }).vm.$emit('quit');
    await flushPromises();

    const track = isShown(wrapper, 'RoleTrack');
    const play = isShown(wrapper, 'GamePlay');

    expect({ track, play }).toEqual({ track: true, play: false });
  });

  it('hides GameOver after restart fires', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);
    await wrapper.findComponent({ name: 'GameOver' }).vm.$emit('restart');
    await flushPromises();

    expect(isShown(wrapper, 'GameOver')).toBe(false);
  });

  it('a second full game flow works correctly after a restart', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);
    await wrapper.findComponent({ name: 'GameOver' }).vm.$emit('restart');
    await flushPromises();

    await startSitting(wrapper, 'session-2', 'concurrency');

    expect(propertyOf(wrapper, 'GamePlay', 'sessionId')).toBe('session-2');
    expect(propertyOf(wrapper, 'GamePlay', 'questionerType')).toBe('concurrency');
  });
});

// ---------------------------------------------------------------------------
// GameOver emits replay  =>  a new sitting of the same quiz. QUIZ-628.
// ---------------------------------------------------------------------------

const replay = async (wrapper: ReturnType<typeof mountMain>) => {
  await wrapper.findComponent({ name: 'GameOver' }).vm.$emit('replay');
  await flushPromises();
};

describe('GamePage - replay starts the same quiz again', () => {
  afterEach(() => {
    vi.mocked(startQuiz).mockReset();
  });

  it('starts the questioner just played, with no topic picks and no token', async () => {
    vi.mocked(startQuiz).mockResolvedValue(startedSessionTwo);
    const wrapper = mountMain();
    await playToGameOver(wrapper);
    await replay(wrapper);

    expect(startQuiz).toHaveBeenCalledWith('http://localhost:3000', 'developer', [], signedOutToken);
  });

  it('shows GamePlay on the new session of the same quiz', async () => {
    vi.mocked(startQuiz).mockResolvedValue(startedSessionTwo);
    const wrapper = mountMain();
    await playToGameOver(wrapper);
    await replay(wrapper);

    expect(isShown(wrapper, 'GameOver')).toBe(false);
    const gamePlay = childNamed(wrapper, 'GamePlay');
    expect(gamePlay.props()).toMatchObject({
      sessionId: 'session-2',
      questionerType: 'developer',
    });
  });

  it('stays on the results and says why when the start is refused', async () => {
    vi.mocked(startQuiz).mockResolvedValue(refusedStart);
    const wrapper = mountMain();
    await playToGameOver(wrapper);
    await replay(wrapper);

    expect(isShown(wrapper, 'GameOver')).toBe(true);
    const replayError = wrapper.find('#replay-error');
    expect(replayError.text()).toBe('Failed to start game. Please try again.');
  });
});

// ---------------------------------------------------------------------------
// QUIZ-890. A sitting on one topic, started from a branch's lessons.
// ---------------------------------------------------------------------------

const playTopicToGameOver = async (wrapper: ReturnType<typeof mountMain>) => {
  await flushPromises();
  await wrapper.findComponent({ name: 'LessonList' }).vm.$emit('gameCreated', 'session-7', 'agentic-coding', undefined, 'Sandboxing');
  await flushPromises();
  await wrapper.findComponent({ name: 'GamePlay' }).vm.$emit('gameOver', 3500, 8);
  await flushPromises();
};

describe('GamePage - a topic sitting', () => {
  afterEach(() => {
    vi.mocked(startQuiz).mockReset();
    globalThis.history.replaceState(noHistoryState, '', '/');
  });

  it('hands the topic to the results screen', async () => {
    const wrapper = mountMain('?lessons=agentic_coding');
    await playTopicToGameOver(wrapper);

    expect(propertyOf(wrapper, 'GameOver', 'topic')).toBe('Sandboxing');
  });

  it('replays the same topic', async () => {
    vi.mocked(startQuiz).mockResolvedValue(startedSessionTwo);
    const wrapper = mountMain('?lessons=agentic_coding');
    await playTopicToGameOver(wrapper);
    await replay(wrapper);

    expect(startQuiz).toHaveBeenCalledWith('http://localhost:3000', 'agentic-coding', ['Sandboxing'], signedOutToken);
  });

  it('returns to the lessons after restart', async () => {
    const wrapper = mountMain('?lessons=agentic_coding');
    await playTopicToGameOver(wrapper);
    await wrapper.findComponent({ name: 'GameOver' }).vm.$emit('restart');
    await flushPromises();

    expect(propertyOf(wrapper, 'LessonList', 'area')).toBe('agentic_coding');
  });
});

// ---------------------------------------------------------------------------
// QUIZ-307 and QUIZ-308. What the URL asks for decides the first screen.
// ---------------------------------------------------------------------------

describe('GamePage - the track link', () => {
  afterEach(() => {
    globalThis.history.replaceState(noHistoryState,'', '/');
  });

  it('shows not found for a track id nothing serves, and no track', () => {
    const wrapper = mountMain('?track=astronaut');

    const trackNotFound = wrapper.find('#track-not-found');
    expect(trackNotFound.exists()).toBe(true);
    expect(isShown(wrapper, 'RoleTrack')).toBe(false);
  });

  it('links from not found back to the start', () => {
    const wrapper = mountMain('?track=astronaut');

    const notFoundLink = wrapper.find('#track-not-found a');
    expect(notFoundLink.attributes('href')).toBe('/');
  });

  // QUIZ-892. Backend Developer is unlisted, so `/` opens the first listed track.
  it('opens the first listed track when the URL names none', () => {
    const wrapper = mountMain('');

    expect(propertyOf(wrapper, 'RoleTrack', 'trackId')).toBe('ai-assisted-developer');
  });

  it('still opens an unlisted track that the URL names', () => {
    const wrapper = mountMain('?track=backend-developer');

    expect(propertyOf(wrapper, 'RoleTrack', 'trackId')).toBe('backend-developer');
  });
});

// ---------------------------------------------------------------------------
// Navbar
// ---------------------------------------------------------------------------

describe('GamePage - navbar', () => {
  it('marks the open track as the active item', () => {
    const wrapper = mountMain('?track=ai-assisted-developer');
    expect(propertyOf(wrapper, 'Navbar', 'activeItem')).toBe('ai-assisted-developer');
  });

  // QUIZ-892. Backend Developer is unlisted until its branches have lessons.
  it('names every listed track and nothing else', () => {
    const wrapper = mountMain();
    expect(propertyOf(wrapper, 'Navbar', 'items')).toEqual([
      { id: 'ai-assisted-developer', label: 'AI-Assisted Developer' },
    ]);
  });

  it('returns to the track from a sitting when the navbar item is clicked', async () => {
    const wrapper = mountMain();
    await startSitting(wrapper);
    expect(isShown(wrapper, 'RoleTrack')).toBe(false);

    await wrapper.findComponent({ name: 'Navbar' }).vm.$emit('itemClick', 'backend-developer');
    await flushPromises();

    expect(isShown(wrapper, 'RoleTrack')).toBe(true);
  });
});
