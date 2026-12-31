import { afterAll, afterEach, describe, it, expect, vi } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import Main from '../../src/pages/GamePage.vue';
import { startQuiz } from '../../src/start-quiz';
import { signedOutToken } from '../fixtures/auth.json';
import { noHistoryState } from '../fixtures/browser.json';
import { startedSessionTwo, refusedStart } from '../fixtures/start-quiz.json';

// The navbar reads this flag when its module loads, so it is off before the imports.
vi.hoisted(() => vi.stubEnv('VITE_FORWARD_DEPLOYMENT_ENGINEER', ''));

afterAll(() => {
  vi.unstubAllEnvs();
});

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
    props: ['sessionId', 'hostAddress', 'questionerType', 'topic'],
    emits: ['gameOver', 'quit'],
    template: '<div data-testid="game-play" />',
  },
}));

vi.mock('../../src/features/game-over/GameOver.vue', () => ({
  default: {
    name: 'GameOver',
    props: ['finalMmr', 'correctAnswers', 'sessionId', 'hostAddress', 'questionerType', 'topic'],
    emits: ['restart', 'replay', 'practice'],
    template: '<div data-testid="game-over" />',
  },
}));

vi.mock('../../src/features/learning/MistakesPage.vue', () => ({
  __esModule: true,
  default: { name: 'MistakesPage', props: ['hostAddress'], template: '<div />' },
}));

vi.mock('../../src/features/learning/ReviewsPage.vue', () => ({
  __esModule: true,
  default: { name: 'ReviewsPage', props: ['hostAddress', 'track'], template: '<div />' },
}));

vi.mock('../../src/features/learning/PracticePage.vue', () => ({
  __esModule: true,
  default: { name: 'PracticePage', props: ['hostAddress', 'sessionId', 'track', 'backLabel'], emits: ['back'], template: '<div />' },
}));

vi.mock('../../src/features/user-profile/UserProfile.vue', () => ({
  default: {
    name: 'UserProfile',
    emits: ['back'],
    template: '<div data-testid="user-profile" />',
  },
}));

vi.mock('../../src/components/TheNavbar.vue', () => ({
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
  const path = `/${search}`;
  globalThis.history.replaceState(noHistoryState,'', path);
  const wrapper = mount(Main, { props: { msg: 'Developer Knowledge Quiz', hostAddress: 'http://localhost:3000' } });
  return wrapper;
};

const childNamed = (wrapper: ReturnType<typeof mountMain>, name: string) => wrapper.findComponent({ name });

const isShown = (wrapper: ReturnType<typeof mountMain>, name: string) => {
  const child = childNamed(wrapper, name);
  const isChildShown = child.exists();
  return isChildShown;
};

const propertyOf = (wrapper: ReturnType<typeof mountMain>, name: string, property: string) => {
  const child = childNamed(wrapper, name);
  const propertyValue = child.props(property);
  return propertyValue;
};

const emitFrom = (wrapper: ReturnType<typeof mountMain>, name: string, event: string, ...eventArguments: unknown[]) => {
  const child = childNamed(wrapper, name);
  child.vm.$emit(event, ...eventArguments);
};

const mockedStartQuiz = vi.mocked(startQuiz);

/**
The track is the only way into a sitting since QUIZ-298.
*/
const startSitting = async (
  wrapper: ReturnType<typeof mountMain>,
  sessionId = 'session-42',
  questionerType = 'developer',
) => {
  await emitFrom(wrapper, 'RoleTrack', 'gameCreated', sessionId, questionerType);
  await flushPromises();
};

const playToGameOver = async (wrapper: ReturnType<typeof mountMain>) => {
  await startSitting(wrapper);
  await emitFrom(wrapper, 'GamePlay', 'gameOver', 3500, 7);
  await flushPromises();
};

// ---------------------------------------------------------------------------
// Initial state. QUIZ-298 made the track the page the app opens on.
// ---------------------------------------------------------------------------

describe('GamePage - initial state', () => {
  it('shows RoleTrack on first render', () => {
    const wrapper = mountMain();
    const trackShown = isShown(wrapper, 'RoleTrack');
    expect(trackShown).toBe(true);
  });

  it('does not show GamePlay on first render', () => {
    const wrapper = mountMain();
    const playShown = isShown(wrapper, 'GamePlay');
    expect(playShown).toBe(false);
  });

  it('does not show GameOver on first render', () => {
    const wrapper = mountMain();
    const gameOverShown = isShown(wrapper, 'GameOver');
    expect(gameOverShown).toBe(false);
  });

  it('opens the track the URL names', () => {
    const wrapper = mountMain('?track=ai-assisted-developer');
    const trackId = propertyOf(wrapper, 'RoleTrack', 'trackId');
    expect(trackId).toBe('ai-assisted-developer');
  });
});

describe('GamePage - lesson link', () => {
  it('shows LessonPage and not RoleTrack for ?lesson=', async () => {
    const wrapper = mountMain('?lesson=tool-selection');
    await vi.dynamicImportSettled();
    await flushPromises();

    const lessonPage = wrapper.find('[data-testid="lesson-page"]');
    const lessonPageShown = lessonPage.exists();
    const trackShown = isShown(wrapper, 'RoleTrack');
    expect(lessonPageShown).toBe(true);
    expect(trackShown).toBe(false);
  });
});

describe('GamePage - lesson list link', () => {
  it('shows LessonList and not RoleTrack for ?lessons=', async () => {
    const wrapper = mountMain('?lessons=agentic_coding');
    await vi.dynamicImportSettled();
    await flushPromises();

    const area = propertyOf(wrapper, 'LessonList', 'area');
    const trackShown = isShown(wrapper, 'RoleTrack');
    expect(area).toBe('agentic_coding');
    expect(trackShown).toBe(false);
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

    const trackShown = isShown(wrapper, 'RoleTrack');
    const playShown = isShown(wrapper, 'GamePlay');
    expect(trackShown).toBe(false);
    expect(playShown).toBe(true);
  });

  it('asks for nothing in between, because nothing is collected', async () => {
    const wrapper = mountMain();
    await startSitting(wrapper);

    const form = wrapper.find('form');
    const formShown = form.exists();
    expect(formShown).toBe(false);
  });

  it('passes the sessionId from gameCreated down to GamePlay', async () => {
    const wrapper = mountMain();
    await startSitting(wrapper);

    const sessionId = propertyOf(wrapper, 'GamePlay', 'sessionId');
    expect(sessionId).toBe('session-42');
  });

  it('passes questionerType developer down to GamePlay', async () => {
    const wrapper = mountMain();
    await startSitting(wrapper);

    const questionerType = propertyOf(wrapper, 'GamePlay', 'questionerType');
    expect(questionerType).toBe('developer');
  });

  it('passes questionerType dsa down to GamePlay', async () => {
    const wrapper = mountMain();
    await startSitting(wrapper, 'session-99', 'concurrency');

    const questionerType = propertyOf(wrapper, 'GamePlay', 'questionerType');
    expect(questionerType).toBe('concurrency');
  });

  it('carries the recycled-bank notice onto the sitting', async () => {
    const wrapper = mountMain();
    await emitFrom(wrapper, 'RoleTrack', 'gameCreated', 'session-42', 'concurrency', 'You have seen these before.');
    await flushPromises();

    const recycledNotice = wrapper.find('#recycled-notice');
    const noticeText = recycledNotice.text();
    expect(noticeText).toContain('You have seen these before.');
  });
});

// ---------------------------------------------------------------------------
// GamePlay emits gameOver  =>  GameOver
// ---------------------------------------------------------------------------

describe('GamePage - game over transitions to GameOver', () => {
  it('hides GamePlay and shows GameOver after gameOver fires', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);

    const playShown = isShown(wrapper, 'GamePlay');
    const gameOverShown = isShown(wrapper, 'GameOver');
    expect(playShown).toBe(false);
    expect(gameOverShown).toBe(true);
  });

  it('passes the final MMR to GameOver as finalMmr', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);

    const finalMmr = propertyOf(wrapper, 'GameOver', 'finalMmr');
    expect(finalMmr).toBe(3500);
  });

  it('passes the right answers to GameOver as correctAnswers', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);

    const correctAnswers = propertyOf(wrapper, 'GameOver', 'correctAnswers');
    expect(correctAnswers).toBe(7);
  });

  it('passes the sessionId through to GameOver', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);

    const sessionId = propertyOf(wrapper, 'GameOver', 'sessionId');
    expect(sessionId).toBe('session-42');
  });

  it('passes the questionerType through to GameOver', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);

    const questionerType = propertyOf(wrapper, 'GameOver', 'questionerType');
    expect(questionerType).toBe('developer');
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
    await emitFrom(wrapper, 'GameOver', 'restart');
    await flushPromises();

    const trackShown = isShown(wrapper, 'RoleTrack');
    expect(trackShown).toBe(true);
  });

  it('shows RoleTrack and no GamePlay after GamePlay emits quit', async () => {
    const wrapper = mountMain();
    await startSitting(wrapper);
    await emitFrom(wrapper, 'GamePlay', 'quit');
    await flushPromises();

    const track = isShown(wrapper, 'RoleTrack');
    const play = isShown(wrapper, 'GamePlay');

    expect({ track, play }).toEqual({ track: true, play: false });
  });

  it('hides GameOver after restart fires', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);
    await emitFrom(wrapper, 'GameOver', 'restart');
    await flushPromises();

    const gameOverShown = isShown(wrapper, 'GameOver');
    expect(gameOverShown).toBe(false);
  });

  it('a second full game flow works correctly after a restart', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);
    await emitFrom(wrapper, 'GameOver', 'restart');
    await flushPromises();

    await startSitting(wrapper, 'session-2', 'concurrency');

    const sessionId = propertyOf(wrapper, 'GamePlay', 'sessionId');
    const questionerType = propertyOf(wrapper, 'GamePlay', 'questionerType');
    expect(sessionId).toBe('session-2');
    expect(questionerType).toBe('concurrency');
  });
});

// ---------------------------------------------------------------------------
// GameOver emits replay  =>  a new sitting of the same quiz. QUIZ-628.
// ---------------------------------------------------------------------------

const replay = async (wrapper: ReturnType<typeof mountMain>) => {
  await emitFrom(wrapper, 'GameOver', 'replay');
  await flushPromises();
};

describe('GamePage - replay starts the same quiz again', () => {
  afterEach(() => {
    mockedStartQuiz.mockReset();
  });

  it('starts the questioner just played, with no topic picks and no token', async () => {
    mockedStartQuiz.mockResolvedValue(startedSessionTwo);
    const wrapper = mountMain();
    await playToGameOver(wrapper);
    await replay(wrapper);

    expect(startQuiz).toHaveBeenCalledWith('http://localhost:3000', 'developer', [], signedOutToken);
  });

  it('shows GamePlay on the new session of the same quiz', async () => {
    mockedStartQuiz.mockResolvedValue(startedSessionTwo);
    const wrapper = mountMain();
    await playToGameOver(wrapper);
    await replay(wrapper);

    const gameOverShown = isShown(wrapper, 'GameOver');
    expect(gameOverShown).toBe(false);
    const gamePlay = childNamed(wrapper, 'GamePlay');
    const gamePlayProperties = gamePlay.props();
    expect(gamePlayProperties).toMatchObject({
      sessionId: 'session-2',
      questionerType: 'developer',
    });
  });

  it('stays on the results and says why when the start is refused', async () => {
    mockedStartQuiz.mockResolvedValue(refusedStart);
    const wrapper = mountMain();
    await playToGameOver(wrapper);
    await replay(wrapper);

    const gameOverShown = isShown(wrapper, 'GameOver');
    expect(gameOverShown).toBe(true);
    const replayError = wrapper.find('#replay-error');
    const errorText = replayError.text();
    expect(errorText).toBe('Failed to start game. Please try again.');
  });
});

// ---------------------------------------------------------------------------
// QUIZ-890. A sitting on one topic, started from a branch's lessons.
// ---------------------------------------------------------------------------

const playTopicToGameOver = async (wrapper: ReturnType<typeof mountMain>) => {
  await flushPromises();
  await emitFrom(wrapper, 'LessonList', 'gameCreated', 'session-7', 'agentic-coding', undefined, 'Sandboxing');
  await flushPromises();
  await emitFrom(wrapper, 'GamePlay', 'gameOver', 3500, 8);
  await flushPromises();
};

describe('GamePage - a topic sitting', () => {
  afterEach(() => {
    mockedStartQuiz.mockReset();
    globalThis.history.replaceState(noHistoryState, '', '/');
  });

  it('hands the topic to the results screen', async () => {
    const wrapper = mountMain('?lessons=agentic_coding');
    await playTopicToGameOver(wrapper);

    const topic = propertyOf(wrapper, 'GameOver', 'topic');
    expect(topic).toBe('Sandboxing');
  });

  it('replays the same topic', async () => {
    mockedStartQuiz.mockResolvedValue(startedSessionTwo);
    const wrapper = mountMain('?lessons=agentic_coding');
    await playTopicToGameOver(wrapper);
    await replay(wrapper);

    expect(startQuiz).toHaveBeenCalledWith('http://localhost:3000', 'agentic-coding', ['Sandboxing'], signedOutToken);
  });

  // QUIZ-1400. The dashboard of a track also starts a quiz on one topic.
  it('keeps the topic and the notice of a sitting from the track', async () => {
    mockedStartQuiz.mockResolvedValue(startedSessionTwo);
    const wrapper = mountMain();
    await emitFrom(wrapper, 'RoleTrack', 'gameCreated', 'session-7', 'agentic-coding', 'You have seen these before.', 'Sandboxing');
    await flushPromises();
    const played = propertyOf(wrapper, 'GamePlay', 'topic');
    const recycledNotice = wrapper.find('#recycled-notice span');
    const noticeText = recycledNotice.text();
    await emitFrom(wrapper, 'GamePlay', 'gameOver', 3500, 8);
    await flushPromises();
    await replay(wrapper);

    expect([played, noticeText]).toEqual(['Sandboxing', 'You have seen these before.']);
    expect(startQuiz).toHaveBeenCalledWith('http://localhost:3000', 'agentic-coding', ['Sandboxing'], signedOutToken);
  });

  it('returns to the lessons after restart', async () => {
    const wrapper = mountMain('?lessons=agentic_coding');
    await playTopicToGameOver(wrapper);
    await emitFrom(wrapper, 'GameOver', 'restart');
    await flushPromises();

    const area = propertyOf(wrapper, 'LessonList', 'area');
    expect(area).toBe('agentic_coding');
  });
});

// ---------------------------------------------------------------------------
// E87 and E88. The learning pages, and practice from the results.
// ---------------------------------------------------------------------------

describe('GamePage - the learning pages', () => {
  afterEach(() => {
    globalThis.history.replaceState(noHistoryState, '', '/');
  });

  it.each([
    ['?mistakes', 'MistakesPage', 'mistakes'],
    ['?reviews', 'ReviewsPage', ''],
    ['?practice=review-1', 'PracticePage', ''],
  ])('opens %s', async (search, page, activeItem) => {
    const wrapper = mountMain(search);
    await vi.dynamicImportSettled();
    await flushPromises();

    const pageShown = isShown(wrapper, page);
    const active = propertyOf(wrapper, 'Navbar', 'activeItem');
    expect([pageShown, active]).toEqual([true, activeItem]);
  });

  // QUIZ-1174.
  it('covers the results with the practice of a sitting', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);
    await emitFrom(wrapper, 'GameOver', 'practice', 'practice-1');
    await flushPromises();

    const resultsShown = isShown(wrapper, 'GameOver');
    const practiced = propertyOf(wrapper, 'PracticePage', 'sessionId');
    expect([resultsShown, practiced]).toEqual([false, 'practice-1']);
  });

  it('shows a new quiz after the player left the practice by the navbar', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);
    await emitFrom(wrapper, 'GameOver', 'practice', 'practice-1');
    await emitFrom(wrapper, 'Navbar', 'itemClick', 'backend-developer');
    await flushPromises();
    await emitFrom(wrapper, 'RoleTrack', 'gameCreated', 'session-43', 'developer');
    await flushPromises();

    const played = propertyOf(wrapper, 'GamePlay', 'sessionId');
    const practiceShown = isShown(wrapper, 'PracticePage');
    expect([played, practiceShown]).toEqual(['session-43', false]);
  });

  it('returns from the practice to the same results', async () => {
    const wrapper = mountMain();
    await playToGameOver(wrapper);
    await emitFrom(wrapper, 'GameOver', 'practice', 'practice-1');
    await flushPromises();
    await emitFrom(wrapper, 'PracticePage', 'back');
    await flushPromises();

    const correct = propertyOf(wrapper, 'GameOver', 'correctAnswers');
    const sitting = propertyOf(wrapper, 'GameOver', 'sessionId');
    expect([correct, sitting]).toEqual([7, 'session-42']);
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
    const notFoundShown = trackNotFound.exists();
    const trackShown = isShown(wrapper, 'RoleTrack');
    expect(notFoundShown).toBe(true);
    expect(trackShown).toBe(false);
  });

  it('links from not found back to the start', () => {
    const wrapper = mountMain('?track=astronaut');

    const notFoundLink = wrapper.find('#track-not-found a');
    const linkHref = notFoundLink.attributes('href');
    expect(linkHref).toBe('/');
  });

  // QUIZ-892: `/` opens the first listed track, and an unlisted track still opens
  // from its link.
  it.each([
    { search: '', opened: 'ai-assisted-developer' },
    { search: '?track=backend-developer', opened: 'backend-developer' },
    { search: '?track=forward-deployment-engineer', opened: 'forward-deployment-engineer' },
  ])('opens $opened for the URL "$search"', ({ search, opened }) => {
    const wrapper = mountMain(search);

    const trackId = propertyOf(wrapper, 'RoleTrack', 'trackId');
    expect(trackId).toBe(opened);
  });
});

// ---------------------------------------------------------------------------
// Navbar
// ---------------------------------------------------------------------------

describe('GamePage - navbar', () => {
  it('marks the open track as the active item', () => {
    const wrapper = mountMain('?track=ai-assisted-developer');
    const activeItem = propertyOf(wrapper, 'Navbar', 'activeItem');
    expect(activeItem).toBe('ai-assisted-developer');
  });

  // QUIZ-892. Backend Developer is unlisted until its branches have lessons, and
  // the feature flag of Forward Deployment Engineer is off.
  it('names every listed track and nothing else', () => {
    const wrapper = mountMain();
    const items = propertyOf(wrapper, 'Navbar', 'items');
    expect(items).toEqual([
      { id: 'ai-assisted-developer', label: 'AI-Assisted Developer' },
    ]);
  });

  it('returns to the track from a sitting when the navbar item is clicked', async () => {
    const wrapper = mountMain();
    await startSitting(wrapper);
    const trackShownBefore = isShown(wrapper, 'RoleTrack');
    expect(trackShownBefore).toBe(false);

    await emitFrom(wrapper, 'Navbar', 'itemClick', 'backend-developer');
    await flushPromises();

    const trackShownAfter = isShown(wrapper, 'RoleTrack');
    expect(trackShownAfter).toBe(true);
  });
});
