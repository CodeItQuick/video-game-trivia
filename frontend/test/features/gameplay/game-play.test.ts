import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import GamePlay from '../../../src/features/gameplay/GamePlay.vue';
import { HOST, SESSION } from '../../support/api';
import { mockFetchHolding, mockFetchSequence } from '../../support/fetch-stubs';
import { mountAndFlush } from '../../support/mounting';
import { answerWithNoReview } from '../../fixtures/api.json';

afterEach(() => vi.unstubAllGlobals());

// Stub ButtonGroup so tests drive answer selection via emits,
// without depending on ButtonGroup's internal DOM.
vi.mock('../../../src/components/ButtonGroup.vue', () => ({
  default: {
    name: 'ButtonGroup',
    props: ['buttons', 'direction', 'maxWidth', 'gap'],
    emits: ['buttonClick'],
    template: '<div data-testid="button-group" />',
  },
}));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const PLAYER = 'Alice';

interface MountOptions {
  sessionId?: string;
  hostAddress?: string;
  questionerType?: 'developer' | 'mbti';
}

const gameplayProperties = ({
  sessionId = SESSION,
  hostAddress = HOST,
  questionerType = 'developer',
}: MountOptions = {}) => ({ sessionId, hostAddress, questionerType });

const mountGamePlay = (options: MountOptions = {}) => {
  const properties = gameplayProperties(options);
  return mount(GamePlay, { props: properties });
};

const isAnswerCall = ([url]: unknown[]) => String(url).includes('/api/answer-question');

// A minimal ask-question response that causes the question UI to appear
const makeAskResponse = (overrides: Record<string, unknown> = {}) => ({
  category: 'The category is General',
  question: ['What is 2+2?', '3', '4', '5', '6', '', ''],
  tags: ['math'],
  totalQuestionsAnswered: 0,
  totalQuestionsNeeded: 10,
  currentPlayerCoins: 0,
  currentPlayerMMR: 2000,
  ...overrides,
});

const makeAnswerResponse = (overrides: Record<string, unknown> = {}) => ({
  gameOver: false,
  currentPlayer: PLAYER,
  correctAnswer: true,
  ...answerWithNoReview,
  currentPlayerCoins: 1,
  totalQuestionsAnswered: 1,
  currentPlayerMMR: 2100,
  ...overrides,
});

const makeEndTurnResponse = () => ({
  currentPlayer: PLAYER,
  correctAnswer: undefined,
  totalQuestionsAnswered: 1,
  currentPlayerCoins: 1,
  currentPlayerMMR: 2100,
});

// Convenience: mount + flush the initial askQuestion call
const mountGamePlayAndFlush = async (
  { options = {}, ask = {} }: { options?: MountOptions; ask?: Record<string, unknown> } = {},
) => {
  mockFetchSequence(makeAskResponse(ask));
  return mountAndFlush(GamePlay, gameplayProperties(options));
};

// ---------------------------------------------------------------------------
// Initial ask-question fetch on mount
// ---------------------------------------------------------------------------

describe('GamePlay – askQuestion called on mount', () => {
  beforeEach(() => {
    mockFetchSequence(makeAskResponse());
  });

  it('calls fetch once when the component mounts', async () => {
    mountGamePlay();
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('calls the ask-question endpoint', async () => {
    mountGamePlay();
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('/api/ask-question'));
  });

  it('includes the session id in the ask-question URL', async () => {
    mountGamePlay({ sessionId: 'session-99' });
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('session_id=session-99'));
  });

  it('uses the hostAddress prop in the ask-question URL', async () => {
    mountGamePlay({ hostAddress: 'https://custom.host' });
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('https://custom.host'));
  });

  it('constructs the full ask-question URL correctly', async () => {
    mountGamePlay();
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/ask-question?session_id=${SESSION}`,
    );
  });
});

// ---------------------------------------------------------------------------
// Rendering – progress bar
// ---------------------------------------------------------------------------

describe('GamePlay – progress bar rendering', () => {
  it('does not show the MBTI progress bar for developer type', async () => {
    const wrapper = await mountGamePlayAndFlush({ options: { questionerType: 'developer' } });
    expect(wrapper.text()).not.toContain('Personality Assessment');
  });

  it('shows the MBTI progress bar for mbti type', async () => {
    const wrapper = await mountGamePlayAndFlush({ options: { questionerType: 'mbti' } });
    expect(wrapper.text()).toContain('Personality Assessment');
  });

  it('does not show the developer progress bar for mbti type', async () => {
    const wrapper = await mountGamePlayAndFlush({ options: { questionerType: 'mbti' } });
    expect(wrapper.text()).not.toContain('Questions:');
  });

  // QUIZ-630. The label is 'Senior Developer Quiz' in developer-quiz.definition.ts,
  // and the trailing "Quiz" is dropped.
  it('names the quiz beside the question count', async () => {
    const wrapper = await mountGamePlayAndFlush({ options: { questionerType: 'developer' } });
    expect(wrapper.text()).toContain('Senior Developer · Question 1 of 10');
  });

  it('does not show the ask-question category', async () => {
    const wrapper = await mountGamePlayAndFlush({ options: { questionerType: 'developer' } });
    expect(wrapper.text()).not.toContain('The category is General');
  });

});

// ---------------------------------------------------------------------------
// Quit. QUIZ-625: the only way out of a sitting.
// ---------------------------------------------------------------------------

describe('GamePlay – quit', () => {
  it('emits quit once when the quit button is clicked', async () => {
    const wrapper = await mountGamePlayAndFlush();
    await wrapper.find('#quit-quiz').trigger('click');
    expect(wrapper.emitted('quit')).toEqual([[]]);
  });
});

// ---------------------------------------------------------------------------
// Rendering – question display after mount fetch
// ---------------------------------------------------------------------------

describe('GamePlay – question display after askQuestion resolves', () => {
  it('shows the question text after fetch resolves', async () => {
    const wrapper = await mountGamePlayAndFlush({
      ask: { category: 'The category is General', question: ['What is 2+2?', '3', '4', '5', '6'] },
    });
    expect(wrapper.text()).toContain('What is 2+2?');
  });

  it('renders the ButtonGroup when a question is loaded', async () => {
    const wrapper = await mountGamePlayAndFlush();
    const group = wrapper.findComponent({ name: 'ButtonGroup' });
    expect(group.exists()).toBe(true);
  });

  it('does not render the ButtonGroup before the fetch resolves', () => {
    mockFetchSequence(makeAskResponse());
    const wrapper = mountGamePlay();
    // flush not called yet
    const group = wrapper.findComponent({ name: 'ButtonGroup' });
    expect(group.exists()).toBe(false);
  });

  it('renders 4-button layout for developer quiz', async () => {
    const wrapper = await mountGamePlayAndFlush({
      ask: { category: 'The category is Senior Developer', question: ['Q?', 'a', 'b', 'c', 'e', '', ''] },
    });
    const buttons = (wrapper.findComponent({ name: 'ButtonGroup' }).props('buttons') as { id: string }[]);
    expect(buttons).toHaveLength(4);
  });

  it('renders 4-button layout for mbti quiz', async () => {
    const wrapper = await mountGamePlayAndFlush({
      options: { questionerType: 'mbti' },
      ask: { category: 'The category is General', question: ['Q?', 'a', 'b', 'c', 'd'] },
    });
    const buttons = (wrapper.findComponent({ name: 'ButtonGroup' }).props('buttons') as { id: string }[]);
    expect(buttons).toHaveLength(4);
  });
});

// ---------------------------------------------------------------------------
// answerQuestion fetch
// ---------------------------------------------------------------------------

describe('GamePlay – answerQuestion fetch', () => {
  it('calls the answer-question endpoint when ButtonGroup emits buttonClick', async () => {
    mockFetchSequence(makeAskResponse(), makeAnswerResponse());
    const wrapper = mountGamePlay();
    await flushPromises();

    await wrapper.findComponent({ name: 'ButtonGroup' }).vm.$emit('buttonClick', '2');
    await flushPromises();

    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('/api/answer-question'));
  });

  it('includes the answer index in the answer-question URL', async () => {
    mockFetchSequence(makeAskResponse(), makeAnswerResponse());
    const wrapper = mountGamePlay();
    await flushPromises();

    await wrapper.findComponent({ name: 'ButtonGroup' }).vm.$emit('buttonClick', '3');
    await flushPromises();

    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('answer_idx=3'));
  });

  it('includes the session id in the answer-question URL', async () => {
    mockFetchSequence(makeAskResponse(), makeAnswerResponse());
    const wrapper = mountGamePlay({ sessionId: 'session-77' });
    await flushPromises();

    await wrapper.findComponent({ name: 'ButtonGroup' }).vm.$emit('buttonClick', '1');
    await flushPromises();

    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('session_id=session-77'));
  });

  it('ignores a second answer click while the first is in flight', async () => {
    mockFetchSequence(
      makeAskResponse(),
      makeAnswerResponse(),
      makeEndTurnResponse(),
      makeAskResponse(),
    );
    const wrapper = mountGamePlay();
    await flushPromises();

    // Both clicks land before anything is awaited, which is the real race: every
    // quiz auto-advances, so the second would answer the question that replaces
    // this one in the same screen position.
    const group = wrapper.findComponent({ name: 'ButtonGroup' });
    group.vm.$emit('buttonClick', '2');
    group.vm.$emit('buttonClick', '2');
    await flushPromises();

    const fetchCalls = vi.mocked(fetch).mock.calls;
    const answerCalls = fetchCalls.filter(call => isAnswerCall(call));
    expect(answerCalls).toHaveLength(1);
  });

  it('disables the answer buttons while an answer is in flight', async () => {
    // Call 1 is the answer request, held open.
    const releaseAnswer = mockFetchHolding(
      [makeAskResponse(), makeAnswerResponse(), makeEndTurnResponse(), makeAskResponse()],
      1,
    );

    const wrapper = mountGamePlay();
    await flushPromises();
    const group = wrapper.findComponent({ name: 'ButtonGroup' });
    group.vm.$emit('buttonClick', '2');
    await flushPromises();

    // answerCount: 4, src/quizzes/developer/developer-quiz.definition.ts:16
    const buttons = group.props('buttons') as { disabled?: boolean }[];
    const disabled = buttons.map(b => b.disabled);
    expect(disabled).toEqual([true, true, true, true]);

    releaseAnswer();
    await flushPromises();
  });
  it('constructs the full answer-question URL correctly', async () => {
    mockFetchSequence(makeAskResponse(), makeAnswerResponse());
    const wrapper = mountGamePlay();
    await flushPromises();

    await wrapper.findComponent({ name: 'ButtonGroup' }).vm.$emit('buttonClick', '2');
    await flushPromises();

    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/answer-question?answer_idx=2&session_id=${SESSION}`,
    );
  });
});

// ---------------------------------------------------------------------------
// Feedback panel after answering
// ---------------------------------------------------------------------------


// Answering advances on its own now: it calls end-turn and then re-asks.
const mountAndAnswer = async () => {
  mockFetchSequence(
    makeAskResponse(),
    makeAnswerResponse(),
    makeEndTurnResponse(),
    makeAskResponse(), // re-asked once the turn ends
  );
  const wrapper = mountGamePlay();
  await flushPromises();
  await wrapper.findComponent({ name: 'ButtonGroup' }).vm.$emit('buttonClick', '2');
  await flushPromises();
  return wrapper;
};

describe('GamePlay – endTurn fetch', () => {
  it('calls the end-turn endpoint after an answer', async () => {
    await mountAndAnswer();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('/api/end-turn'));
  });

  it('includes the session id in the end-turn URL', async () => {
    mockFetchSequence(
      makeAskResponse(),
      makeAnswerResponse(),
      makeEndTurnResponse(),
      makeAskResponse(),
    );
    const wrapper = mountGamePlay({ sessionId: 'session-55' });
    await flushPromises();
    await wrapper.findComponent({ name: 'ButtonGroup' }).vm.$emit('buttonClick', '2');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('session_id=session-55'));
  });

  it('constructs the full end-turn URL correctly', async () => {
    await mountAndAnswer();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/end-turn?session_id=${SESSION}`,
    );
  });

  it('hides the "Next Question" button after end turn resolves', async () => {
    await mountAndAnswer();
    // fetch calls: initial ask + answer + end-turn + re-ask = 4
    expect(vi.mocked(fetch)).toHaveBeenCalledTimes(4);
    expect(vi.mocked(fetch)).toHaveBeenLastCalledWith(
      `${HOST}/api/ask-question?session_id=${SESSION}`,
    );
  });
});

// ---------------------------------------------------------------------------
// gameOver emission
// ---------------------------------------------------------------------------

const mountAndAnswerWithGameOver = async (overrides: Record<string, unknown> = {}) => {
  mockFetchSequence(
    makeAskResponse(),
    makeAnswerResponse({ gameOver: true, currentPlayer: PLAYER, currentPlayerMMR: 3500, ...overrides }),
  );
  const wrapper = mountGamePlay();
  await flushPromises();
  await wrapper.findComponent({ name: 'ButtonGroup' }).vm.$emit('buttonClick', '2');
  await flushPromises();
  return wrapper;
};

describe('GamePlay – gameOver event', () => {
  it('emits gameOver when the backend signals the game is over', async () => {
    const wrapper = await mountAndAnswerWithGameOver();
    expect(wrapper.emitted('gameOver')).toEqual([[3500, 1]]);
  });

  it('emits gameOver carrying the MMR and the right answers, since there is no name', async () => {
    const wrapper = await mountAndAnswerWithGameOver({ currentPlayerMMR: 3500 });
    expect(wrapper.emitted('gameOver')![0]).toEqual([3500, 1]);
  });

  it('emits gameOver with the final MMR from the backend', async () => {
    const wrapper = await mountAndAnswerWithGameOver({ currentPlayerMMR: 3500 });
    const [finalMMR] = wrapper.emitted('gameOver')![0] as [number];
    expect(finalMMR).toBe(3500);
  });

  it('emits gameOver exactly once', async () => {
    const wrapper = await mountAndAnswerWithGameOver();
    expect(wrapper.emitted('gameOver')).toHaveLength(1);
  });

  it('does not emit gameOver when the game is not over', async () => {
    mockFetchSequence(makeAskResponse(), makeAnswerResponse({ gameOver: false }));
    const wrapper = mountGamePlay();
    await flushPromises();
    await wrapper.findComponent({ name: 'ButtonGroup' }).vm.$emit('buttonClick', '2');
    await flushPromises();
    expect(wrapper.emitted('gameOver')).toBeUndefined();
  });

  it('does not emit gameOver when gameOver field is missing from the response', async () => {
    mockFetchSequence(makeAskResponse(), makeAnswerResponse({ gameOver: undefined }));
    const wrapper = mountGamePlay();
    await flushPromises();
    await wrapper.findComponent({ name: 'ButtonGroup' }).vm.$emit('buttonClick', '2');
    await flushPromises();
    expect(wrapper.emitted('gameOver')).toBeUndefined();
  });
});
