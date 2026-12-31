import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import GamePlay from '../../../src/features/gameplay/GamePlay.vue';
import { HOST, SESSION } from '../../support/api';
import { mockFetchByPath, mockFetchByPathRefusing, mockFetchHolding } from '../../support/fetch-stubs';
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

const pressNext = async (wrapper: ReturnType<typeof mount>) => {
  await wrapper.get('.quiz-next').trigger('click');
  await flushPromises();
};

const askCalls = () => {
  const urls = vi.mocked(fetch).mock.calls.map(([url]) => String(url));
  const asks = urls.filter(url => url.includes('/api/ask-question'));
  return asks;
};

const REVIEW = {
  questionerType: 'developer',
  questionKey: 'key-1',
  questionText: 'What is 2+2?',
  answers: ['3', '4', '5', '6'],
  userAnswerIndex: 1,
  correctAnswerIndex: 1,
  partialCredit: 0,
  explanation: 'Two and two make four.',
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
  questionReview: REVIEW,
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

// By path, because the page also asks for the lesson index.
const mockApi = (
  { ask = makeAskResponse(), answer = makeAnswerResponse() }: { ask?: Record<string, unknown>; answer?: Record<string, unknown> } = {},
) => mockFetchByPath({
  '/api/ask-question': ask,
  '/api/answer-question': answer,
  '/api/end-turn': makeEndTurnResponse(),
}, {});

// Convenience: mount + flush the initial askQuestion call
const mountGamePlayAndFlush = async (
  { options = {}, ask = {} }: { options?: MountOptions; ask?: Record<string, unknown> } = {},
) => {
  const askResponse = makeAskResponse(ask);
  mockApi({ ask: askResponse });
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
    mockApi({ ask: askResponse });
  });

  it('asks for one question when the component mounts', async () => {
    mountGamePlay();
    await flushPromises();
    const asks = askCalls();
    expect(asks).toHaveLength(1);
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
    mockApi({ ask: askResponse });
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
    mockApi({ ask: askResponse, answer: answerResponse });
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
    mockApi({ ask: askResponse, answer: answerResponse });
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
    mockApi({ ask: askResponse, answer: answerResponse });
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
    mockApi({ ask: askResponse, answer: answerResponse });
    const wrapper = mountGamePlay();
    await flushPromises();

    // Both clicks land before anything is awaited, which is the real race.
    const group = wrapper.findComponent({ name: 'ButtonGroup' });
    group.vm.$emit('buttonClick', '2');
    group.vm.$emit('buttonClick', '2');
    await flushPromises();

    const fetchCalls = vi.mocked(fetch).mock.calls;
    const answerCalls = fetchCalls.filter(call => isAnswerCall(call));
    expect(answerCalls).toHaveLength(1);
  });

  it('disables the answer buttons while an answer is in flight', async () => {
    // Call 1 is the lesson index, and call 2 is the answer request, held open.
    const askResponse = makeAskResponse();
    const answerResponse = makeAnswerResponse();
    const endTurnResponse = makeEndTurnResponse();
    const releaseAnswer = mockFetchHolding(
      [askResponse, {}, answerResponse, endTurnResponse],
      2,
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
    mockApi({ ask: askResponse, answer: answerResponse });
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


const mountAndAnswer = async () => {
  const askResponse = makeAskResponse();
  const answerResponse = makeAnswerResponse();
  mockApi({ ask: askResponse, answer: answerResponse });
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
    mockApi({ ask: askResponse, answer: answerResponse });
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
});

// ---------------------------------------------------------------------------
// gameOver emission
// ---------------------------------------------------------------------------

const mountAndAnswerWithGameOver = async (overrides: Record<string, unknown> = {}) => {
  const askResponse = makeAskResponse();
  const answerResponse = makeAnswerResponse({ gameOver: true, currentPlayer: PLAYER, currentPlayerMMR: 3500, ...overrides });
  mockApi({ ask: askResponse, answer: answerResponse });
  const wrapper = mountGamePlay();
  await flushPromises();
  await emitAnswer(wrapper, '2');
  await flushPromises();
  await pressNext(wrapper);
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
    mockApi({ ask: askResponse, answer: answerResponse });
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
    mockApi({ ask: askResponse, answer: answerResponse });
    const wrapper = mountGamePlay();
    await flushPromises();
    await emitAnswer(wrapper, '2');
    await flushPromises();
    const gameOverEvents = wrapper.emitted('gameOver');
    expect(gameOverEvents).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// The setup, and the feedback
// ---------------------------------------------------------------------------

// QUIZ-1336.
describe('GamePlay – setup', () => {
  it('puts the setup before the question, and outside its heading', async () => {
    const wrapper = await mountGamePlayAndFlush({ ask: { setup: 'A scenario. It has two sentences.' } });
    const texts = wrapper.findAll('.question-setup, h1').map(element => element.text());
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

  it('offers feedback once on the question that was just answered', async () => {
    const wrapper = await mountAndAnswer();
    const controls = wrapper.findAll('.question-report');
    expect(controls).toHaveLength(1);
  });
});

// ---------------------------------------------------------------------------
// QUIZ-1401. Right or wrong after each answer
// ---------------------------------------------------------------------------

const mountAndAnswerReviewed = async (review: Record<string, unknown>, answer: Record<string, unknown> = {}) => {
  mockApi({ answer: makeAnswerResponse({ questionReview: { ...REVIEW, ...review }, ...answer }) });
  const wrapper = await mountAndFlush(GamePlay, gameplayProperties());
  emitAnswer(wrapper, '2');
  await flushPromises();
  return wrapper;
};

describe('GamePlay – the reply to an answer', () => {
  it.each([
    ['Right', 'the right answer', { userAnswerIndex: 1 }],
    ['Wrong', 'a wrong answer', { userAnswerIndex: 0 }],
    ['Partly right', 'an answer with partial credit', { userAnswerIndex: 0, partialCredit: 0.5 }],
  ] as const)('says %s for %s', async (expected, _name, review) => {
    const wrapper = await mountAndAnswerReviewed(review);
    const verdict = wrapper.get('.quiz-verdict').text();
    expect(verdict).toBe(expected);
  });

  // QUIZ-1406.
  it('gives each step one main heading', async () => {
    const wrapper = await mountAndAnswerReviewed({});
    const replyHeadings = wrapper.findAll('h1').map(heading => heading.text());
    await pressNext(wrapper);
    const questionHeadings = wrapper.findAll('h1').map(heading => heading.text());
    expect(replyHeadings).toEqual(['Right']);
    expect(questionHeadings).toEqual(['What is 2+2?']);
  });

  it('gives the reason in place of the question', async () => {
    const wrapper = await mountAndAnswerReviewed({});
    const options = wrapper.findAllComponents({ name: 'ButtonGroup' });
    const replyText = wrapper.get('.quiz-reply').text();
    expect(options).toHaveLength(0);
    expect(replyText).toContain('Two and two make four.');
  });

  it('stays on the question that was answered, and asks for no other', async () => {
    const wrapper = await mountAndAnswerReviewed({});
    const panelLines = panelLinesOf(wrapper);
    const asks = askCalls();
    expect(panelLines).toEqual(['Senior Developer', 'Question 1 of 10']);
    expect(asks).toHaveLength(1);
  });

  it('asks one more question for two fast presses of the button', async () => {
    const wrapper = await mountAndAnswerReviewed({});
    const next = wrapper.get('.quiz-next');
    void next.trigger('click');
    void next.trigger('click');
    await flushPromises();
    const asks = askCalls();
    const options = wrapper.findAllComponents({ name: 'ButtonGroup' });
    expect(asks).toHaveLength(2);
    expect(options).toHaveLength(1);
  });

  it.each([
    ['Next question', false],
    ['See your results', true],
  ])('names the button "%s"', async (expected, gameOver) => {
    const wrapper = await mountAndAnswerReviewed({}, { gameOver });
    const label = wrapper.get('.quiz-next').text();
    expect(label).toBe(expected);
  });

  it('marks the answer of the player and the right one in words', async () => {
    const wrapper = await mountAndAnswerReviewed({ userAnswerIndex: 0 });
    const replyText = wrapper.get('.quiz-reply').text();
    expect(replyText).toContain('✗ Your Answer');
    expect(replyText).toContain('✓ Correct');
  });

  it('ends no turn after the last answer', async () => {
    await mountAndAnswerReviewed({}, { gameOver: true });
    const urls = vi.mocked(fetch).mock.calls.map(([url]) => String(url));
    const endTurns = urls.filter(url => url.includes('/api/end-turn'));
    expect(endTurns).toHaveLength(0);
  });

  it('offers no way past the results after the last answer', async () => {
    const wrapper = await mountAndAnswerReviewed({}, { gameOver: true });
    const quitButtons = wrapper.findAll('#quit-quiz');
    expect(quitButtons).toHaveLength(0);
  });

  it('asks the next question only after the turn has ended', async () => {
    // Call 1 is the lesson index, call 2 the answer, and call 3 the end of the turn, held open.
    const releaseEndTurn = mockFetchHolding([makeAskResponse(), {}, makeAnswerResponse(), makeEndTurnResponse(), makeAskResponse()], 3);
    const wrapper = await mountAndFlush(GamePlay, gameplayProperties());
    emitAnswer(wrapper, '2');
    await flushPromises();
    await pressNext(wrapper);
    const asksBefore = askCalls();
    releaseEndTurn();
    await flushPromises();
    const asksAfter = askCalls();
    expect(asksBefore).toHaveLength(1);
    expect(asksAfter).toHaveLength(2);
  });

  it('says beside the button that the next question did not load, and tries again', async () => {
    const wrapper = await mountAndAnswerReviewed({});
    mockFetchByPathRefusing({}, {}, '/api/ask-question', 500);
    await pressNext(wrapper);
    const message = wrapper.get('.quiz-reply [role="alert"]').text();
    mockApi();
    await pressNext(wrapper);
    const options = wrapper.findAllComponents({ name: 'ButtonGroup' });
    expect(message).toBe('Failed to load question. Please try again.');
    expect(options).toHaveLength(1);
  });

  // The real fade keeps the old button in the page for a moment.
  it('skips no question for a press while the reply fades out', async () => {
    mockApi();
    const wrapper = mount(GamePlay, { props: gameplayProperties(), global: { stubs: { transition: false } } });
    await flushPromises();
    emitAnswer(wrapper, '2');
    await vi.waitFor(() => wrapper.get('.quiz-next'));
    const next = wrapper.get('.quiz-next');
    await next.trigger('click');
    await flushPromises();
    await next.trigger('click');
    await flushPromises();
    const asks = askCalls();
    expect(asks).toHaveLength(2);
  });

  it('shows the results only after the button is pressed', async () => {
    const wrapper = await mountAndAnswerReviewed({}, { gameOver: true });
    const gameOverEvents = wrapper.emitted('gameOver');
    expect(gameOverEvents).toBeUndefined();
  });

  it('goes to the results for an answer that was sent again after the quiz ended', async () => {
    const wrapper = await mountAndAnswerReviewed({}, { ...answerWithNoReview, gameOver: true, currentPlayerMMR: 3500 });
    const gameOverEvents = wrapper.emitted('gameOver');
    expect(gameOverEvents).toEqual([[3500, 1]]);
  });

  it('asks the next question of a survey with no extra press', async () => {
    mockApi({ answer: makeAnswerResponse() });
    const wrapper = await mountAndFlush(GamePlay, gameplayProperties({ questionerType: 'mbti' }));
    emitAnswer(wrapper, '2');
    await flushPromises();
    const asks = askCalls();
    const replies = wrapper.findAll('.quiz-reply');
    expect(asks).toHaveLength(2);
    expect(replies).toHaveLength(0);
  });

  it('moves the focus to the verdict, and then to the next question', async () => {
    mockApi();
    const wrapper = mount(GamePlay, { props: gameplayProperties(), attachTo: document.body });
    await flushPromises();
    emitAnswer(wrapper, '2');
    await flushPromises();
    const { activeElement: verdict } = document;
    const focusedAfterAnswer = verdict?.textContent;
    await pressNext(wrapper);
    const { activeElement: question } = document;
    const focusedAfterNext = question?.textContent;
    wrapper.unmount();
    expect(focusedAfterAnswer).toBe('Right');
    expect(focusedAfterNext).toBe('What is 2+2?');
  });
});
