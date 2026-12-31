import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import GamePlay from '../../../src/features/gameplay/GamePlay.vue';
import { HOST, SESSION } from '../../support/api';
import { mockFetchHolding, mockFetchSequence } from '../../support/fetch-stubs';
import { mountAndFlush } from '../../support/mounting';
import { answerWithNoReview } from '../../fixtures/api.json';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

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
  questionerType?: 'developer' | 'mbti' | 'llm-fundamentals';
  topic?: string;
}

const gameplayProperties = ({
  sessionId = SESSION,
  hostAddress = HOST,
  questionerType = 'developer',
  topic,
}: MountOptions = {}) => ({ sessionId, hostAddress, questionerType, topic });

const mountGamePlay = (options: MountOptions = {}) => {
  const properties = gameplayProperties(options);
  const wrapper = mount(GamePlay, { props: properties });
  return wrapper;
};

const isAnswerCall = ([url]: unknown[]) => {
  const urlText = String(url);
  const isAnswerUrl = urlText.includes('/api/answer-question');
  return isAnswerUrl;
};

const emitAnswer = (wrapper: ReturnType<typeof mount>, answerIndex: string) => {
  const group = wrapper.findComponent({ name: 'ButtonGroup' });
  group.vm.$emit('buttonClick', answerIndex);
};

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
  const askResponse = makeAskResponse(ask);
  mockFetchSequence(askResponse);
  const properties = gameplayProperties(options);
  const wrapper = await mountAndFlush(GamePlay, properties);
  return wrapper;
};

// ---------------------------------------------------------------------------
// Initial ask-question fetch on mount
// ---------------------------------------------------------------------------

describe('GamePlay – askQuestion called on mount', () => {
  beforeEach(() => {
    const askResponse = makeAskResponse();
    mockFetchSequence(askResponse);
  });

  it('calls fetch once when the component mounts', async () => {
    mountGamePlay();
    await flushPromises();
    const fetchMock = vi.mocked(fetch);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it('calls the ask-question endpoint', async () => {
    mountGamePlay();
    await flushPromises();
    const fetchMock = vi.mocked(fetch);
    const expectedUrlPart = expect.stringContaining('/api/ask-question');
    expect(fetchMock).toHaveBeenCalledWith(expectedUrlPart);
  });

  it('includes the session id in the ask-question URL', async () => {
    mountGamePlay({ sessionId: 'session-99' });
    await flushPromises();
    const fetchMock = vi.mocked(fetch);
    const expectedUrlPart = expect.stringContaining('session_id=session-99');
    expect(fetchMock).toHaveBeenCalledWith(expectedUrlPart);
  });

  it('uses the hostAddress prop in the ask-question URL', async () => {
    mountGamePlay({ hostAddress: 'https://custom.host' });
    await flushPromises();
    const fetchMock = vi.mocked(fetch);
    const expectedUrlPart = expect.stringContaining('https://custom.host');
    expect(fetchMock).toHaveBeenCalledWith(expectedUrlPart);
  });

  it('constructs the full ask-question URL correctly', async () => {
    mountGamePlay();
    await flushPromises();
    const fetchMock = vi.mocked(fetch);
    const expectedUrl = `${HOST}/api/ask-question?session_id=${SESSION}`;
    expect(fetchMock).toHaveBeenCalledWith(
      expectedUrl,
    );
  });
});

// ---------------------------------------------------------------------------
// Rendering – progress bar
// ---------------------------------------------------------------------------

const panelLinesOf = (wrapper: ReturnType<typeof mount>) => {
  const lines = wrapper.findAll('.cover-panel p');
  const texts = lines.map(line => {
    const text = line.text();
    return text;
  });
  return texts;
};

describe('GamePlay – progress bar rendering', () => {
  it.each([
    ['does not show the MBTI progress bar for developer type', 'developer', 'Personality Assessment'],
    ['does not show the developer progress bar for mbti type', 'mbti', 'Questions:'],
    ['does not show the ask-question category', 'developer', 'The category is General'],
  ] as const)('%s', async (_name, questionerType, absent) => {
    const wrapper = await mountGamePlayAndFlush({ options: { questionerType } });
    const pageText = wrapper.text();
    expect(pageText).not.toContain(absent);
  });

  it('shows the MBTI progress bar for mbti type', async () => {
    const wrapper = await mountGamePlayAndFlush({ options: { questionerType: 'mbti' } });
    const pageText = wrapper.text();
    expect(pageText).toContain('Personality Assessment');
  });

  // QUIZ-630. The label is 'Senior Developer Quiz' in developer-quiz.definition.ts,
  // and the trailing "Quiz" is dropped.
  it('names the quiz beside the question count', async () => {
    const wrapper = await mountGamePlayAndFlush({ options: { questionerType: 'developer' } });
    const panelLines = panelLinesOf(wrapper);
    expect(panelLines).toEqual(['Senior Developer', 'Question 1 of 10']);
  });

  // QUIZ-1400.
  it.each([
    ['a topic under its quiz', { questionerType: 'llm-fundamentals', topic: 'Hallucination & Fabrication' }, ['How LLMs Work', 'Hallucination & fabrication', 'Question 1 of 10']],
    ['a quiz on the whole branch once', { questionerType: 'llm-fundamentals' }, ['How LLMs Work', 'Question 1 of 10']],
    ['what a survey is', { questionerType: 'mbti' }, ['Personality Assessment', 'MBTI Personality', 'Question 1 of 10']],
  ] as const)('names %s on the cover', async (_name, options, expected) => {
    const wrapper = await mountGamePlayAndFlush({ options });
    const panelLines = panelLinesOf(wrapper);
    expect(panelLines).toEqual(expected);
  });
});

// ---------------------------------------------------------------------------
// Quit. QUIZ-625: the only way out of a sitting.
// ---------------------------------------------------------------------------

describe('GamePlay – quit', () => {
  it('emits quit once when the quit button is clicked', async () => {
    const wrapper = await mountGamePlayAndFlush();
    const quitButton = wrapper.find('#quit-quiz');
    await quitButton.trigger('click');
    const quitEvents = wrapper.emitted('quit');
    expect(quitEvents).toEqual([[]]);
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
    const pageText = wrapper.text();
    expect(pageText).toContain('What is 2+2?');
  });

  it('renders the ButtonGroup when a question is loaded', async () => {
    const wrapper = await mountGamePlayAndFlush();
    const group = wrapper.findComponent({ name: 'ButtonGroup' });
    const groupExists = group.exists();
    expect(groupExists).toBe(true);
  });

  it('does not render the ButtonGroup before the fetch resolves', () => {
    const askResponse = makeAskResponse();
    mockFetchSequence(askResponse);
    const wrapper = mountGamePlay();
    // flush not called yet
    const group = wrapper.findComponent({ name: 'ButtonGroup' });
    const groupExists = group.exists();
    expect(groupExists).toBe(false);
  });

  it('renders 4-button layout for developer quiz', async () => {
    const wrapper = await mountGamePlayAndFlush({
      ask: { category: 'The category is Senior Developer', question: ['Q?', 'a', 'b', 'c', 'e', '', ''] },
    });
    const group = wrapper.findComponent({ name: 'ButtonGroup' });
    const buttons = (group.props('buttons') as { id: string }[]);
    expect(buttons).toHaveLength(4);
  });

  // QUIZ-1399.
  it('sets the options of a multiple-choice question in one column', async () => {
    const wrapper = await mountGamePlayAndFlush();
    const group = wrapper.findComponent({ name: 'ButtonGroup' });
    const direction = group.props('direction');
    expect(direction).toBe('vertical');
  });

  it('renders 4-button layout for mbti quiz', async () => {
    const wrapper = await mountGamePlayAndFlush({
      options: { questionerType: 'mbti' },
      ask: { category: 'The category is General', question: ['Q?', 'a', 'b', 'c', 'd'] },
    });
    const group = wrapper.findComponent({ name: 'ButtonGroup' });
    const buttons = (group.props('buttons') as { id: string }[]);
    expect(buttons).toHaveLength(4);
  });
});

// ---------------------------------------------------------------------------
// answerQuestion fetch
// ---------------------------------------------------------------------------

describe('GamePlay – answerQuestion fetch', () => {
  it('calls the answer-question endpoint when ButtonGroup emits buttonClick', async () => {
    const askResponse = makeAskResponse();
    const answerResponse = makeAnswerResponse();
    mockFetchSequence(askResponse, answerResponse);
    const wrapper = mountGamePlay();
    await flushPromises();

    await emitAnswer(wrapper, '2');
    await flushPromises();

    const fetchMock = vi.mocked(fetch);

    const expectedUrlPart = expect.stringContaining('/api/answer-question');

    expect(fetchMock).toHaveBeenCalledWith(expectedUrlPart);
  });

  it('includes the answer index in the answer-question URL', async () => {
    const askResponse = makeAskResponse();
    const answerResponse = makeAnswerResponse();
    mockFetchSequence(askResponse, answerResponse);
    const wrapper = mountGamePlay();
    await flushPromises();

    await emitAnswer(wrapper, '3');
    await flushPromises();

    const fetchMock = vi.mocked(fetch);

    const expectedUrlPart = expect.stringContaining('answer_idx=3');

    expect(fetchMock).toHaveBeenCalledWith(expectedUrlPart);
  });

  it('includes the session id in the answer-question URL', async () => {
    const askResponse = makeAskResponse();
    const answerResponse = makeAnswerResponse();
    mockFetchSequence(askResponse, answerResponse);
    const wrapper = mountGamePlay({ sessionId: 'session-77' });
    await flushPromises();

    await emitAnswer(wrapper, '1');
    await flushPromises();

    const fetchMock = vi.mocked(fetch);

    const expectedUrlPart = expect.stringContaining('session_id=session-77');

    expect(fetchMock).toHaveBeenCalledWith(expectedUrlPart);
  });

  it('ignores a second answer click while the first is in flight', async () => {
    const askResponse = makeAskResponse();
    const answerResponse = makeAnswerResponse();
    const endTurnResponse = makeEndTurnResponse();
    const nextAskResponse = makeAskResponse();
    mockFetchSequence(
      askResponse,
      answerResponse,
      endTurnResponse,
      nextAskResponse,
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
    const askResponse = makeAskResponse();
    const answerResponse = makeAnswerResponse();
    const endTurnResponse = makeEndTurnResponse();
    const nextAskResponse = makeAskResponse();
    const releaseAnswer = mockFetchHolding(
      [askResponse, answerResponse, endTurnResponse, nextAskResponse],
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
    vi.useFakeTimers({ toFake: ['performance'], now: 0 });
    const askResponse = makeAskResponse();
    const answerResponse = makeAnswerResponse();
    mockFetchSequence(askResponse, answerResponse);
    const wrapper = mountGamePlay();
    await flushPromises();
    vi.advanceTimersByTime(1500);

    await emitAnswer(wrapper, '2');
    await flushPromises();

    const fetchMock = vi.mocked(fetch);

    const expectedUrl = `${HOST}/api/answer-question?answer_idx=2&session_id=${SESSION}&active_ms=1500`;

    expect(fetchMock).toHaveBeenCalledWith(

      expectedUrl,

    );
  });
});

// ---------------------------------------------------------------------------
// Feedback panel after answering
// ---------------------------------------------------------------------------


// Answering advances on its own now: it calls end-turn and then re-asks.
const mountAndAnswer = async () => {
  const askResponse = makeAskResponse();
  const answerResponse = makeAnswerResponse();
  const endTurnResponse = makeEndTurnResponse();
  const nextAskResponse = makeAskResponse();
  mockFetchSequence(
    askResponse,
    answerResponse,
    endTurnResponse,
    nextAskResponse, // re-asked once the turn ends
  );
  const wrapper = mountGamePlay();
  await flushPromises();
  await emitAnswer(wrapper, '2');
  await flushPromises();
  return wrapper;
};

describe('GamePlay – endTurn fetch', () => {
  it('calls the end-turn endpoint after an answer', async () => {
    await mountAndAnswer();
    const fetchMock = vi.mocked(fetch);
    const expectedUrlPart = expect.stringContaining('/api/end-turn');
    expect(fetchMock).toHaveBeenCalledWith(expectedUrlPart);
  });

  it('includes the session id in the end-turn URL', async () => {
    const askResponse = makeAskResponse();
    const answerResponse = makeAnswerResponse();
    const endTurnResponse = makeEndTurnResponse();
    const nextAskResponse = makeAskResponse();
    mockFetchSequence(
      askResponse,
      answerResponse,
      endTurnResponse,
      nextAskResponse,
    );
    const wrapper = mountGamePlay({ sessionId: 'session-55' });
    await flushPromises();
    await emitAnswer(wrapper, '2');
    await flushPromises();
    const fetchMock = vi.mocked(fetch);
    const expectedUrlPart = expect.stringContaining('session_id=session-55');
    expect(fetchMock).toHaveBeenCalledWith(expectedUrlPart);
  });

  it('constructs the full end-turn URL correctly', async () => {
    await mountAndAnswer();
    const fetchMock = vi.mocked(fetch);
    const expectedUrl = `${HOST}/api/end-turn?session_id=${SESSION}`;
    expect(fetchMock).toHaveBeenCalledWith(
      expectedUrl,
    );
  });

  it('hides the "Next Question" button after end turn resolves', async () => {
    await mountAndAnswer();
    // fetch calls: initial ask + answer + end-turn + re-ask = 4
    const fetchMock = vi.mocked(fetch);
    expect(fetchMock).toHaveBeenCalledTimes(4);
    const expectedUrl = `${HOST}/api/ask-question?session_id=${SESSION}`;
    expect(fetchMock).toHaveBeenLastCalledWith(
      expectedUrl,
    );
  });
});

// ---------------------------------------------------------------------------
// gameOver emission
// ---------------------------------------------------------------------------

const mountAndAnswerWithGameOver = async (overrides: Record<string, unknown> = {}) => {
  const askResponse = makeAskResponse();
  const answerResponse = makeAnswerResponse({ gameOver: true, currentPlayer: PLAYER, currentPlayerMMR: 3500, ...overrides });
  mockFetchSequence(
    askResponse,
    answerResponse,
  );
  const wrapper = mountGamePlay();
  await flushPromises();
  await emitAnswer(wrapper, '2');
  await flushPromises();
  return wrapper;
};

describe('GamePlay – gameOver event', () => {
  it('emits gameOver when the backend signals the game is over', async () => {
    const wrapper = await mountAndAnswerWithGameOver();
    const gameOverEvents = wrapper.emitted('gameOver');
    expect(gameOverEvents).toEqual([[3500, 1]]);
  });

  it('emits gameOver carrying the MMR and the right answers, since there is no name', async () => {
    const wrapper = await mountAndAnswerWithGameOver({ currentPlayerMMR: 3500 });
    const [firstGameOver] = wrapper.emitted('gameOver')!;
    expect(firstGameOver).toEqual([3500, 1]);
  });

  it('emits gameOver with the final MMR from the backend', async () => {
    const wrapper = await mountAndAnswerWithGameOver({ currentPlayerMMR: 3500 });
    const [finalMMR] = wrapper.emitted('gameOver')![0] as [number, number];
    expect(finalMMR).toBe(3500);
  });

  it('emits gameOver exactly once', async () => {
    const wrapper = await mountAndAnswerWithGameOver();
    const gameOverEvents = wrapper.emitted('gameOver');
    expect(gameOverEvents).toHaveLength(1);
  });

  it('does not emit gameOver when the game is not over', async () => {
    const askResponse = makeAskResponse();
    const answerResponse = makeAnswerResponse({ gameOver: false });
    mockFetchSequence(askResponse, answerResponse);
    const wrapper = mountGamePlay();
    await flushPromises();
    await emitAnswer(wrapper, '2');
    await flushPromises();
    const gameOverEvents = wrapper.emitted('gameOver');
    expect(gameOverEvents).toBeUndefined();
  });

  it('does not emit gameOver when gameOver field is missing from the response', async () => {
    const askResponse = makeAskResponse();
    const answerResponse = makeAnswerResponse({ gameOver: undefined });
    mockFetchSequence(askResponse, answerResponse);
    const wrapper = mountGamePlay();
    await flushPromises();
    await emitAnswer(wrapper, '2');
    await flushPromises();
    const gameOverEvents = wrapper.emitted('gameOver');
    expect(gameOverEvents).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// QUIZ-1243. Feedback on the question before
// ---------------------------------------------------------------------------

const reviewOf = (questionText: string) => ({ questionerType: 'developer', questionKey: `key-${questionText}`, setup: 'A scenario.', questionText });

// Answers one question, whose review names `questionText`.
const answerQuestionNamed = async (wrapper: ReturnType<typeof mount>, questionText: string) => {
  const answerResponse = makeAnswerResponse({ questionReview: reviewOf(questionText) });
  mockFetchSequence(answerResponse, makeEndTurnResponse(), makeAskResponse());
  emitAnswer(wrapper, '1');
  await flushPromises();
};

// QUIZ-1336.
describe('GamePlay – setup', () => {
  it('puts the setup before the question, and outside its heading', async () => {
    const wrapper = await mountGamePlayAndFlush({ ask: { setup: 'A scenario. It has two sentences.' } });
    const texts = wrapper.findAll('.question-setup, h3').map(element => element.text());
    expect(texts).toEqual(['A scenario. It has two sentences.', 'What is 2+2?']);
  });

  it('shows no setup for a question without one', async () => {
    const wrapper = await mountGamePlayAndFlush();
    const setups = wrapper.findAll('.question-setup');
    expect(setups).toHaveLength(0);
  });
});

describe('GamePlay – feedback', () => {
  it('offers no feedback before the first answer', async () => {
    const wrapper = await mountGamePlayAndFlush();
    const controls = wrapper.findAll('.question-report');
    expect(controls).toHaveLength(0);
  });

  it('offers feedback on the question that was just answered', async () => {
    const wrapper = await mountGamePlayAndFlush();
    await answerQuestionNamed(wrapper, 'First');
    const named = wrapper.get('.question-report__question').text();
    expect(named).toBe('A scenario.First');
  });

  it('sets the setup of the last question apart from the question', async () => {
    const wrapper = await mountGamePlayAndFlush();
    await answerQuestionNamed(wrapper, 'First');
    const parts = wrapper.findAll('.question-report__question > *').map(element => element.text());
    expect(parts).toEqual(['A scenario.', 'First']);
  });

  it('keeps the form on its question while the player writes', async () => {
    const wrapper = await mountGamePlayAndFlush();
    await answerQuestionNamed(wrapper, 'First');
    const details = wrapper.get<HTMLDetailsElement>('.question-report details');
    details.element.open = true;
    await details.trigger('toggle');
    await answerQuestionNamed(wrapper, 'Second');
    const named = wrapper.get('.question-report__question').text();
    expect(named).toBe('A scenario.First');
  });
});
