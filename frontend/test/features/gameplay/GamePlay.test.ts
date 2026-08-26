import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import GamePlay from '../../../src/features/gameplay/GamePlay.vue';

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

const HOST = 'http://localhost:3000';
const SESSION = 'session-42';
const PLAYER = 'Alice';

interface MountOptions {
  initialPlayer?: string;
  sessionId?: string;
  hostAddress?: string;
  questionerType?: 'developer' | 'mbti';
}

const mountGamePlay = ({
  initialPlayer = PLAYER,
  sessionId = SESSION,
  hostAddress = HOST,
  questionerType = 'developer',
}: MountOptions = {}) =>
  mount(GamePlay, {
    props: { initialPlayer, sessionId, hostAddress, questionerType },
  });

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
  questionReview: null,
  currentPlayerCoins: 1,
  totalQuestionsAnswered: 1,
  currentPlayerMMR: 2100,
  ...overrides,
});

const makeEndTurnResponse = (overrides: Record<string, unknown> = {}) => ({
  currentPlayer: PLAYER,
  correctAnswer: undefined,
  totalQuestionsAnswered: 1,
  currentPlayerCoins: 1,
  currentPlayerMMR: 2100,
  ...overrides,
});

// Set up fetch to return ask → answer → end-turn responses in sequence
const mockFetchSequence = (...responses: Record<string, unknown>[]) => {
  let call = 0;
  vi.stubGlobal(
    'fetch',
    vi.fn().mockImplementation(() => {
      const response = responses[call] ?? responses[responses.length - 1];
      call++;
      return Promise.resolve({ ok: true, json: () => Promise.resolve(response) });
    }),
  );
};

// Convenience: mount + flush the initial askQuestion call
const mountAndFlush = async (options: MountOptions = {}, askOverrides: Record<string, unknown> = {}) => {
  mockFetchSequence(makeAskResponse(askOverrides));
  const wrapper = mountGamePlay(options);
  await flushPromises();
  return wrapper;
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
// Rendering – heading
// ---------------------------------------------------------------------------

describe('GamePlay – heading rendering', () => {
  it('shows "Developer Quiz" in the heading for developer type', async () => {
    const wrapper = await mountAndFlush({ questionerType: 'developer' });
    expect(wrapper.find('h1').text()).toContain('Developer Quiz');
  });

  it('shows "MBTI Personality Quiz" in the heading for mbti type', async () => {
    const wrapper = await mountAndFlush({ questionerType: 'mbti' });
    expect(wrapper.find('h1').text()).toContain('MBTI Personality Quiz');
  });

  it('shows the initial player name in the heading', async () => {
    const wrapper = await mountAndFlush({ initialPlayer: 'Alice' });
    expect(wrapper.find('h1').text()).toContain('Alice');
  });
});

// ---------------------------------------------------------------------------
// Rendering – progress bar
// ---------------------------------------------------------------------------

describe('GamePlay – progress bar rendering', () => {
  it('shows the developer progress bar for developer type', async () => {
    const wrapper = await mountAndFlush({ questionerType: 'developer' });
    expect(wrapper.text()).toContain('Questions:');
  });

  it('does not show the MBTI progress bar for developer type', async () => {
    const wrapper = await mountAndFlush({ questionerType: 'developer' });
    expect(wrapper.text()).not.toContain('Personality Assessment');
  });

  it('shows the MBTI progress bar for mbti type', async () => {
    const wrapper = await mountAndFlush({ questionerType: 'mbti' });
    expect(wrapper.text()).toContain('Personality Assessment');
  });

  it('does not show the developer progress bar for mbti type', async () => {
    const wrapper = await mountAndFlush({ questionerType: 'mbti' });
    expect(wrapper.text()).not.toContain('Questions:');
  });

  it('reflects totalQuestionsAnswered and totalQuestionsNeeded from the backend', async () => {
    const wrapper = await mountAndFlush(
      { questionerType: 'developer' },
      { totalQuestionsAnswered: 3, totalQuestionsNeeded: 10 },
    );
    expect(wrapper.text()).toContain('3/10');
  });

  it('reflects the MMR from the backend in the developer progress bar', async () => {
    const wrapper = await mountAndFlush(
      { questionerType: 'developer' },
      { currentPlayerMMR: 2500 },
    );
    expect(wrapper.text()).toContain('2500');
  });
});

// ---------------------------------------------------------------------------
// Rendering – question display after mount fetch
// ---------------------------------------------------------------------------

describe('GamePlay – question display after askQuestion resolves', () => {
  it('shows the question text after fetch resolves', async () => {
    const wrapper = await mountAndFlush(
      {},
      { category: 'The category is General', question: ['What is 2+2?', '3', '4', '5', '6'] },
    );
    expect(wrapper.text()).toContain('What is 2+2?');
  });

  it('renders the ButtonGroup when a question is loaded', async () => {
    const wrapper = await mountAndFlush();
    expect(wrapper.findComponent({ name: 'ButtonGroup' }).exists()).toBe(true);
  });

  it('does not render the ButtonGroup before the fetch resolves', () => {
    mockFetchSequence(makeAskResponse());
    const wrapper = mountGamePlay();
    // flush not called yet
    expect(wrapper.findComponent({ name: 'ButtonGroup' }).exists()).toBe(false);
  });

  it('shows tags for developer quiz when tags are returned', async () => {
    const wrapper = await mountAndFlush(
      { questionerType: 'developer' },
      { tags: ['algorithms', 'data-structures'] },
    );
    expect(wrapper.text()).toContain('algorithms');
    expect(wrapper.text()).toContain('data-structures');
  });

  it('does not show tags for mbti quiz', async () => {
    const wrapper = await mountAndFlush(
      { questionerType: 'mbti' },
      { tags: ['personality'] },
    );
    expect(wrapper.text()).not.toContain('personality');
  });

  it('renders 4-button layout for developer quiz', async () => {
    const wrapper = await mountAndFlush(
      {},
      { category: 'The category is Senior Developer', question: ['Q?', 'a', 'b', 'c', 'e', '', ''] },
    );
    const buttons = (wrapper.findComponent({ name: 'ButtonGroup' }).props('buttons') as { id: string }[]);
    expect(buttons).toHaveLength(4);
  });

  it('renders 4-button layout for mbti quiz', async () => {
    const wrapper = await mountAndFlush(
      { questionerType: 'mbti' },
      { category: 'The category is General', question: ['Q?', 'a', 'b', 'c', 'd'] },
    );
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

describe('GamePlay – feedback panel after answering', () => {
  const mountAndAnswer = async (answerOverrides: Record<string, unknown> = {}, mountOptions: MountOptions = {}) => {
    mockFetchSequence(makeAskResponse(), makeAnswerResponse(answerOverrides));
    const wrapper = mountGamePlay(mountOptions);
    await flushPromises();
    await wrapper.findComponent({ name: 'ButtonGroup' }).vm.$emit('buttonClick', '2');
    await flushPromises();
    return wrapper;
  };

  it('shows the "Next Question" button after answering', async () => {
    const wrapper = await mountAndAnswer();
    expect(wrapper.find('button[type="button"]').text()).toBe('Next Question');
  });

  it('hides the ButtonGroup after answering', async () => {
    const wrapper = await mountAndAnswer();
    expect(wrapper.findComponent({ name: 'ButtonGroup' }).exists()).toBe(false);
  });

  it('shows a correct feedback message for developer quiz when answer is correct', async () => {
    const wrapper = await mountAndAnswer({ correctAnswer: true }, { questionerType: 'developer' });
    expect(wrapper.text()).toContain('Correct!');
  });

  it('shows a wrong feedback message for developer quiz when answer is incorrect', async () => {
    const wrapper = await mountAndAnswer({ correctAnswer: false }, { questionerType: 'developer' });
    expect(wrapper.text()).toContain('Wrong!');
  });

  it('does not show correct/wrong feedback for mbti quiz', async () => {
    const wrapper = await mountAndAnswer({ correctAnswer: true }, { questionerType: 'mbti' });
    expect(wrapper.text()).not.toContain('Correct!');
    expect(wrapper.text()).not.toContain('Wrong!');
  });

  it('shows the updated MMR in the feedback for developer quiz', async () => {
    const wrapper = await mountAndAnswer({ correctAnswer: true, currentPlayerMMR: 2200 }, { questionerType: 'developer' });
    expect(wrapper.text()).toContain('2200');
  });

  it('shows the question review for developer quiz on incorrect answer', async () => {
    const questionReview = {
      questionText: 'What is 2+2?',
      answers: ['3', '4', '5'],
      userAnswerIndex: 0,
      correctAnswerIndex: 1,
    };
    const wrapper = await mountAndAnswer(
      { correctAnswer: false, questionReview },
      { questionerType: 'developer' },
    );
    expect(wrapper.text()).toContain('What is 2+2?');
  });

  it('does not show the question review on a correct answer with no explanation', async () => {
    const questionReview = {
      questionText: 'What is 2+2?',
      answers: ['3', '4', '5'],
      userAnswerIndex: 1,
      correctAnswerIndex: 1,
      explanation: '',
    };
    const wrapper = await mountAndAnswer(
      { correctAnswer: true, questionReview },
      { questionerType: 'developer' },
    );
    expect(wrapper.text()).not.toContain('Question Review');
  });

  it('shows the question review on a correct answer when the question has an explanation', async () => {
    const questionReview = {
      questionText: 'What is 2+2?',
      answers: ['3', '4', '5'],
      userAnswerIndex: 1,
      correctAnswerIndex: 1,
      explanation: 'Four is the sum of two and two.',
    };
    const wrapper = await mountAndAnswer(
      { correctAnswer: true, questionReview },
      { questionerType: 'developer' },
    );
    expect(wrapper.text()).toContain('Question Review');
    expect(wrapper.text()).toContain('Four is the sum of two and two.');
  });

  it('shows the explanation on a wrong answer when the question has one', async () => {
    const questionReview = {
      questionText: 'What is 2+2?',
      answers: ['3', '4', '5'],
      userAnswerIndex: 0,
      correctAnswerIndex: 1,
      explanation: 'Three is one short.',
    };
    const wrapper = await mountAndAnswer(
      { correctAnswer: false, questionReview },
      { questionerType: 'developer' },
    );
    expect(wrapper.text()).toContain('Three is one short.');
  });

  it('shows the claim, grade and linked sources for a cited question', async () => {
    const questionReview = {
      questionText: 'What is 2+2?',
      answers: ['3', '4', '5'],
      userAnswerIndex: 1,
      correctAnswerIndex: 1,
      explanation: 'Four is the sum of two and two.',
      citations: [{
        area: 'software_testing',
        claimId: 'software_testing-17',
        claim: 'Flaky tests erode developer trust in the test suite.',
        grade: 'strong',
        role: 'key',
        sources: [{
          n: 18,
          title: 'A Survey of Flaky Tests',
          url: 'https://consensus.app/papers/details/abc/',
          authors: 'Owain Parry et al.',
          year: 2022,
        }],
      }],
    };
    const wrapper = await mountAndAnswer(
      { correctAnswer: true, questionReview },
      { questionerType: 'developer' },
    );
    expect(wrapper.text()).toContain('Evidence');
    expect(wrapper.text()).toContain('strong');
    expect(wrapper.text()).toContain('Flaky tests erode developer trust');
    expect(wrapper.text()).toContain('Sources');

    const link = wrapper.find('a[href="https://consensus.app/papers/details/abc/"]');
    expect(link.exists()).toBe(true);
    expect(link.text()).toBe('A Survey of Flaky Tests');
    expect(link.attributes('rel')).toContain('noopener');
  });

  it('shows a folklore citation without an empty Sources heading', async () => {
    const questionReview = {
      questionText: 'What is 2+2?',
      answers: ['3', '4', '5'],
      userAnswerIndex: 1,
      correctAnswerIndex: 1,
      explanation: 'Four is the sum of two and two.',
      // Folklore claims cite no papers by design, so the Sources block must
      // disappear entirely rather than render an empty list.
      citations: [{
        area: 'software_testing',
        claimId: 'software_testing-41',
        claim: 'Reaching a coverage threshold of around 80% is a meaningful quality gate.',
        grade: 'folklore',
        role: 'distractor',
        sources: [],
      }],
    };
    const wrapper = await mountAndAnswer(
      { correctAnswer: true, questionReview },
      { questionerType: 'developer' },
    );
    expect(wrapper.text()).toContain('Common belief, not supported');
    expect(wrapper.text()).toContain('meaningful quality gate');
    expect(wrapper.text()).not.toContain('Sources');
  });

  it('shows no evidence block for a question with no citations', async () => {
    const questionReview = {
      questionText: 'What is 2+2?',
      answers: ['3', '4', '5'],
      userAnswerIndex: 1,
      correctAnswerIndex: 1,
      explanation: 'Four is the sum of two and two.',
      citations: [],
    };
    const wrapper = await mountAndAnswer(
      { correctAnswer: true, questionReview },
      { questionerType: 'developer' },
    );
    expect(wrapper.text()).toContain('Four is the sum of two and two.');
    expect(wrapper.text()).not.toContain('Evidence');
    expect(wrapper.text()).not.toContain('Sources');
    expect(wrapper.text()).not.toContain('Common belief');
  });

  it('opens the review for a cited question even with no explanation', async () => {
    const questionReview = {
      questionText: 'What is 2+2?',
      answers: ['3', '4', '5'],
      userAnswerIndex: 1,
      correctAnswerIndex: 1,
      explanation: '',
      citations: [{
        area: 'software_testing',
        claimId: 'software_testing-17',
        claim: 'Flaky tests erode developer trust in the test suite.',
        grade: 'strong',
        role: 'key',
        sources: [],
      }],
    };
    const wrapper = await mountAndAnswer(
      { correctAnswer: true, questionReview },
      { questionerType: 'developer' },
    );
    expect(wrapper.text()).toContain('Question Review');
    expect(wrapper.text()).toContain('Flaky tests erode developer trust');
  });

  it('does not show the question review for mbti quiz', async () => {
    const questionReview = {
      questionText: 'Some MBTI question',
      answers: ['a', 'b'],
      userAnswerIndex: 0,
      correctAnswerIndex: 1,
    };
    const wrapper = await mountAndAnswer(
      { correctAnswer: false, questionReview },
      { questionerType: 'mbti' },
    );
    expect(wrapper.text()).not.toContain('Question Review');
  });
});

// ---------------------------------------------------------------------------
// endTurn fetch
// ---------------------------------------------------------------------------

describe('GamePlay – endTurn fetch', () => {
  const mountAndAnswerThenEndTurn = async (endTurnOverrides: Record<string, unknown> = {}) => {
    mockFetchSequence(
      makeAskResponse(),
      makeAnswerResponse(),
      makeEndTurnResponse(endTurnOverrides),
      makeAskResponse(), // re-triggered ask after turn ends
    );
    const wrapper = mountGamePlay();
    await flushPromises();
    await wrapper.findComponent({ name: 'ButtonGroup' }).vm.$emit('buttonClick', '2');
    await flushPromises();
    await wrapper.find('button[type="button"]').trigger('click');
    await flushPromises();
    return wrapper;
  };

  it('calls the end-turn endpoint when "Next Question" is clicked', async () => {
    await mountAndAnswerThenEndTurn();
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
    await wrapper.find('button[type="button"]').trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('session_id=session-55'));
  });

  it('constructs the full end-turn URL correctly', async () => {
    await mountAndAnswerThenEndTurn();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/end-turn?session_id=${SESSION}`,
    );
  });

  it('hides the "Next Question" button after end turn resolves', async () => {
    const wrapper = await mountAndAnswerThenEndTurn();
    expect(wrapper.find('button[type="button"]').exists()).toBe(false);
  });

  it('calls ask-question again after end turn resolves', async () => {
    await mountAndAnswerThenEndTurn();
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

describe('GamePlay – gameOver event', () => {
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

  it('emits gameOver when the backend signals the game is over', async () => {
    const wrapper = await mountAndAnswerWithGameOver();
    expect(wrapper.emitted('gameOver')).toBeTruthy();
  });

  it('emits gameOver with the player name from the backend', async () => {
    const wrapper = await mountAndAnswerWithGameOver({ currentPlayer: 'Alice' });
    const [winner] = wrapper.emitted('gameOver')![0] as [string, number];
    expect(winner).toBe('Alice');
  });

  it('emits gameOver with the final MMR from the backend', async () => {
    const wrapper = await mountAndAnswerWithGameOver({ currentPlayerMMR: 3500 });
    const [, finalMMR] = wrapper.emitted('gameOver')![0] as [string, number];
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
    expect(wrapper.emitted('gameOver')).toBeFalsy();
  });

  it('does not emit gameOver when gameOver field is missing from the response', async () => {
    mockFetchSequence(makeAskResponse(), makeAnswerResponse({ gameOver: undefined }));
    const wrapper = mountGamePlay();
    await flushPromises();
    await wrapper.findComponent({ name: 'ButtonGroup' }).vm.$emit('buttonClick', '2');
    await flushPromises();
    expect(wrapper.emitted('gameOver')).toBeFalsy();
  });
});
