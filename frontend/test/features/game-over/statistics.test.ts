import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import Statistics from '../../../src/features/game-over/QuizStatistics.vue';
import { HOST, SESSION } from '../../support/api';
import { mockFetchJson } from '../../support/fetch-stubs';
import { mountAndFlush } from '../../support/mounting';
import { surveyWithNoTagMastery, bankWithNoBeliefAudit } from '../../fixtures/api.json';

afterEach(() => vi.unstubAllGlobals());

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

interface MountOptions {
  show?: boolean;
  sessionId?: string;
  hostAddress?: string;
  questionerType?: 'developer' | 'mbti' | 'system-design' | 'devops' | 'agile' | 'security' | 'frontend' | 'code-quality' | 'software-testing' | 'work-style' | 'leadership' | 'folklore' | 'grade-the-claim' | 'databases' | 'api-design' | 'concurrency' | 'observability' | 'llm-fundamentals' | 'ai-workflow' | 'prompting' | 'context-retrieval' | 'llm-evaluation' | 'llm-apis' | 'ai-code-review' | 'ai-governance' | 'agentic-coding' | 'ai-security' | 'vibe-coding' | 'agent-specs' | 'systems-integration' | 'customer-discovery' | 'solution-scoping' | 'pilot-delivery';
}

const statisticsProperties = ({
  show = true,
  sessionId = SESSION,
  hostAddress = HOST,
  questionerType = 'developer',
}: MountOptions = {}) => ({ show, sessionId, hostAddress, questionerType });

const mountStats = (options: MountOptions = {}) => {
  const properties = statisticsProperties(options);
  const wrapper = mount(Statistics, { props: properties });
  return wrapper;
};

const makeDeveloperStats = (overrides: Record<string, unknown> = {}) => ({
  totalAttempts: 10,
  correctAnswers: 7,
  incorrectAnswers: 3,
  accuracyRate: 70,
  totalMmrGained: 150,
  tagPerformance: [{ tag: 'algorithms', correct: 4, total: 5, percentage: 80 }],
  strongestTopics: [{ tag: 'algorithms', correct: 4, total: 5, percentage: 80 }],
  weakestTopics: [{ tag: 'databases', correct: 1, total: 3, percentage: 33 }],
  difficultyBreakdown: {
    easy: { correct: 3, total: 3, percentage: 100 },
    medium: { correct: 2, total: 4, percentage: 50 },
    hard: { correct: 2, total: 3, percentage: 67 },
  },
  questionerType: 'developer',
  ...overrides,
});

const makeMBTIStats = (overrides: Record<string, unknown> = {}) => ({
  totalAttempts: 24,
  correctAnswers: 24,
  incorrectAnswers: 0,
  accuracyRate: 100,
  totalMmrGained: 0,
  tagPerformance: [{ tag: 'Energy', correct: 6, total: 6, percentage: 100 }],
  strongestTopics: [{ tag: 'Energy', correct: 6, total: 6, percentage: 100 }],
  weakestTopics: [{ tag: 'Lifestyle', correct: 3, total: 6, percentage: 50 }],
  difficultyBreakdown: {},
  personalityType: 'INTJ',
  personalityScores: { EI: 3, NS: -2, TF: 5, JP: -1 },
  questionerType: 'mbti',
  ...overrides,
});

const mountStatsAndFlush = async (options: MountOptions = {}, stats: Record<string, unknown> = makeDeveloperStats()) => {
  mockFetchJson(stats);
  const properties = statisticsProperties(options);
  const wrapper = await mountAndFlush(Statistics, properties);
  return wrapper;
};

// ---------------------------------------------------------------------------
// Visibility – show prop
// ---------------------------------------------------------------------------

// The overlay is a <dialog> now, so it is always in the DOM and its open state
// is what varies. jsdom implements no dialog API, so these assert on the
// content instead, which is still what appears and disappears. Whether the
// dialog actually opens is covered in e2e, against a real browser.
describe('Statistics – visibility', () => {
  it('renders the modal when show is true', async () => {
    const wrapper = await mountStatsAndFlush({ show: true });
    const statisticsModal = wrapper.find('#statistics-modal');
    const statisticsModalShown = statisticsModal.exists();
    expect(statisticsModalShown).toBe(true);
  });

  it('does not render the modal when show is false', () => {
    const stats = makeDeveloperStats();
    mockFetchJson(stats);
    const wrapper = mountStats({ show: false });
    const statisticsModal = wrapper.find('#statistics-modal');
    const statisticsModalShown = statisticsModal.exists();
    expect(statisticsModalShown).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Fetch – URL construction
// ---------------------------------------------------------------------------

describe('Statistics – fetchStatistics URL', () => {
  beforeEach(() => {
    const stats = makeDeveloperStats();
    mockFetchJson(stats);
  });

  it('calls fetch once when show is true on mount', async () => {
    mountStats({ show: true });
    await flushPromises();
    const fetchMock = vi.mocked(fetch);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it('does not call fetch when show is false', () => {
    mountStats({ show: false });
    const fetchMock = vi.mocked(fetch);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('calls the statistics endpoint', async () => {
    mountStats({ show: true });
    await flushPromises();
    const fetchMock = vi.mocked(fetch);
    const requestedUrl = expect.stringContaining('/api/statistics');
    expect(fetchMock).toHaveBeenCalledWith(requestedUrl);
  });

  it('includes the session id in the URL', async () => {
    mountStats({ show: true, sessionId: 'session-99' });
    await flushPromises();
    const fetchMock = vi.mocked(fetch);
    const requestedUrl = expect.stringContaining('session_id=session-99');
    expect(fetchMock).toHaveBeenCalledWith(requestedUrl);
  });

  it('uses the hostAddress prop as the base URL', async () => {
    mountStats({ show: true, hostAddress: 'https://custom.host' });
    await flushPromises();
    const fetchMock = vi.mocked(fetch);
    const requestedUrl = expect.stringContaining('https://custom.host');
    expect(fetchMock).toHaveBeenCalledWith(requestedUrl);
  });

  it('constructs the full statistics URL correctly', async () => {
    mountStats({ show: true });
    await flushPromises();
    const fetchMock = vi.mocked(fetch);
    expect(fetchMock).toHaveBeenCalledWith(
      'http://localhost:3000/api/statistics?session_id=session-42',
    );
  });

  it('re-fetches statistics when show toggles from false to true', async () => {
    const wrapper = mountStats({ show: false });
    const fetchMock = vi.mocked(fetch);
    expect(fetchMock).not.toHaveBeenCalled();

    await wrapper.setProps({ show: true });
    await flushPromises();
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it('calls fetch a second time when show toggles off then on again', async () => {
    const wrapper = mountStats({ show: true });
    await flushPromises();

    await wrapper.setProps({ show: false });
    await wrapper.setProps({ show: true });
    await flushPromises();

    const fetchMock = vi.mocked(fetch);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});

// ---------------------------------------------------------------------------
// Loading state
// ---------------------------------------------------------------------------

describe('Statistics – loading state', () => {
  it('shows "Loading statistics..." while fetch is in flight', () => {
    const neverResolves = new Promise(() => {});
    const pendingFetch = vi.fn();
    pendingFetch.mockReturnValue(neverResolves);
    vi.stubGlobal('fetch', pendingFetch);
    const wrapper = mountStats({ show: true });
    const text = wrapper.text();
    expect(text).toContain('Loading statistics...');
  });

  it('hides the loading message after fetch resolves', async () => {
    const wrapper = await mountStatsAndFlush({ show: true });
    const text = wrapper.text();
    expect(text).not.toContain('Loading statistics...');
  });
});

// ---------------------------------------------------------------------------
// close event
// ---------------------------------------------------------------------------

describe('Statistics – close event', () => {
  it('emits close when the overlay backdrop is clicked', async () => {
    const wrapper = await mountStatsAndFlush({ show: true });
    const statisticsOverlay = wrapper.find('#statistics-overlay');
    await statisticsOverlay.trigger('click');
    const closeEvents = wrapper.emitted('close');
    expect(closeEvents).toEqual([[]]);
  });

  it('emits close when the ✕ close button is clicked', async () => {
    const wrapper = await mountStatsAndFlush({ show: true });
    const closeButton = wrapper.find('#close-button');
    await closeButton.trigger('click');
    const closeEvents = wrapper.emitted('close');
    expect(closeEvents).toEqual([[]]);
  });

  it('emits close exactly once per button click', async () => {
    const wrapper = await mountStatsAndFlush({ show: true });
    const closeButton = wrapper.find('#close-button');
    await closeButton.trigger('click');
    const closeEvents = wrapper.emitted('close');
    expect(closeEvents).toHaveLength(1);
  });

  it('does not emit close when clicking inside the modal content', async () => {
    const wrapper = await mountStatsAndFlush({ show: true });
    const statisticsModal = wrapper.find('#statistics-modal');
    await statisticsModal.trigger('click');
    const closeEvents = wrapper.emitted('close');
    expect(closeEvents).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// Developer quiz – overall performance section
// ---------------------------------------------------------------------------

describe('Statistics – developer overall performance section', () => {
  it('shows the overall performance section for developer quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'developer' });
    const text = wrapper.text();
    expect(text).toContain('Overall Performance');
  });

  it('does not show the overall performance section for mbti quiz', async () => {
    const stats = makeMBTIStats();
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).not.toContain('Overall Performance');
  });

  it('renders the correct/total questions answered from the backend', async () => {
    const stats = makeDeveloperStats({ correctAnswers: 7, totalAttempts: 10 });
    const wrapper = await mountStatsAndFlush({}, stats);
    const text = wrapper.text();
    expect(text).toContain('7/10');
  });

  it('renders the accuracy rate from the backend', async () => {
    const stats = makeDeveloperStats({ accuracyRate: 70 });
    const wrapper = await mountStatsAndFlush({}, stats);
    const text = wrapper.text();
    expect(text).toContain('70.0%');
  });

  it('renders a positive MMR with a + prefix', async () => {
    const stats = makeDeveloperStats({ totalMmrGained: 150 });
    const wrapper = await mountStatsAndFlush({}, stats);
    const text = wrapper.text();
    expect(text).toContain('+150');
  });

  it('renders a negative MMR without a + prefix', async () => {
    const stats = makeDeveloperStats({ totalMmrGained: -50 });
    const wrapper = await mountStatsAndFlush({}, stats);
    const text = wrapper.text();
    expect(text).toContain('-50');
    expect(text).not.toContain('+-50');
  });

  it('applies the positive CSS class to a positive MMR value', async () => {
    const stats = makeDeveloperStats({ totalMmrGained: 150 });
    const wrapper = await mountStatsAndFlush({}, stats);
    const mmrValuePositive = wrapper.find('#mmr-value-positive');
    const mmrValuePositiveShown = mmrValuePositive.exists();
    expect(mmrValuePositiveShown).toBe(true);
  });

  it('applies the negative CSS class to a negative MMR value', async () => {
    const stats = makeDeveloperStats({ totalMmrGained: -50 });
    const wrapper = await mountStatsAndFlush({}, stats);
    const mmrValueNegative = wrapper.find('#mmr-value-negative');
    const mmrValueNegativeShown = mmrValueNegative.exists();
    expect(mmrValueNegativeShown).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// Developer quiz – difficulty breakdown
// ---------------------------------------------------------------------------

describe('Statistics – developer difficulty breakdown', () => {
  // QUIZ-627: the tiers are difficulties, so no rank name reaches this panel.
  it.each([
    ['shows the difficulty breakdown section for developer quiz', 'Performance by Difficulty'],
    ['maps "easy" to the Easy label', '🟢 Easy'],
    ['maps "medium" to the Medium label', '🟡 Medium'],
    ['maps "hard" to the Hard label', '🟠 Hard'],
  ])('%s', async (_title, shown) => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'developer' });
    const text = wrapper.text();
    expect(text).toContain(shown);
  });

  it('does not show the difficulty breakdown for mbti quiz', async () => {
    const stats = makeMBTIStats();
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).not.toContain('Performance by Difficulty');
  });

  it('shows no rank name in the difficulty breakdown', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'developer' });
    const text = wrapper.text();
    expect(text).not.toContain('Junior Developer');
  });

  it('shows the score for each difficulty', async () => {
    const stats = makeDeveloperStats({
      difficultyBreakdown: { easy: { correct: 3, total: 3, percentage: 100 } },
    });
    const wrapper = await mountStatsAndFlush({}, stats);
    const text = wrapper.text();
    expect(text).toContain('3/3');
  });

  it('shows the percentage for each difficulty', async () => {
    const stats = makeDeveloperStats({
      difficultyBreakdown: { easy: { correct: 3, total: 3, percentage: 100 } },
    });
    const wrapper = await mountStatsAndFlush({}, stats);
    const text = wrapper.text();
    expect(text).toContain('100.0%');
  });
});

// ---------------------------------------------------------------------------
// Developer quiz – strongest/weakest topics
// ---------------------------------------------------------------------------

describe('Statistics – developer strongest and weakest topics', () => {
  it('shows the strongest topics section for developer quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'developer' });
    const text = wrapper.text();
    expect(text).toContain('Your Strongest Topics');
  });

  it('shows the weakest topics section for developer quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'developer' });
    const text = wrapper.text();
    expect(text).toContain('Areas for Improvement');
  });

  it('renders the strongest topic tag name', async () => {
    const stats = makeDeveloperStats({
      strongestTopics: [{ tag: 'algorithms', correct: 4, total: 5, percentage: 80 }],
    });
    const wrapper = await mountStatsAndFlush({}, stats);
    const text = wrapper.text();
    expect(text).toContain('algorithms');
  });

  it('renders the weakest topic tag name', async () => {
    const stats = makeDeveloperStats({
      weakestTopics: [{ tag: 'databases', correct: 1, total: 3, percentage: 33 }],
    });
    const wrapper = await mountStatsAndFlush({}, stats);
    const text = wrapper.text();
    expect(text).toContain('databases');
  });

  it('does not show the strongest topics section when the list is empty', async () => {
    const stats = makeDeveloperStats({ strongestTopics: [] });
    const wrapper = await mountStatsAndFlush({}, stats);
    const text = wrapper.text();
    expect(text).not.toContain('Your Strongest Topics');
  });

  it('does not show the weakest topics section when the list is empty', async () => {
    const stats = makeDeveloperStats({ weakestTopics: [] });
    const wrapper = await mountStatsAndFlush({}, stats);
    const text = wrapper.text();
    expect(text).not.toContain('Areas for Improvement');
  });
});

// ---------------------------------------------------------------------------
// Developer quiz – all topics
// ---------------------------------------------------------------------------

describe('Statistics – developer all topics section', () => {
  it('shows the all topics section for developer quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'developer' });
    const text = wrapper.text();
    expect(text).toContain('All Topics Covered');
  });

  it('does not show the all topics section when the list is empty', async () => {
    const stats = makeDeveloperStats({ tagPerformance: [] });
    const wrapper = await mountStatsAndFlush({}, stats);
    const text = wrapper.text();
    expect(text).not.toContain('All Topics Covered');
  });

  it('renders each tag name in the all topics section', async () => {
    const stats = makeDeveloperStats({
      tagPerformance: [{ tag: 'algorithms', correct: 4, total: 5, percentage: 80 }],
    });
    const wrapper = await mountStatsAndFlush({}, stats);
    const chipNameAlgorithms = wrapper.find('#chip-name-algorithms');
    const chipNameAlgorithmsText = chipNameAlgorithms.text();
    expect(chipNameAlgorithmsText).toBe('algorithms');
  });
});

// ---------------------------------------------------------------------------
// Mastery map – QUIZ-076
// ---------------------------------------------------------------------------

describe('Statistics – mastery map', () => {
  it('shows the map beside the quiz panel when the server sends one', async () => {
    const stats = makeDeveloperStats({
      tagMastery: [{ tag: 'algorithms', questions: 4, covered: 0, correct: 0, untouched: true }],
    });
    const wrapper = await mountStatsAndFlush({}, stats);

    const tagMasteryMap = wrapper.find('#tag-mastery-map');
    const tagMasteryMapShown = tagMasteryMap.exists();
    expect(tagMasteryMapShown).toBe(true);
    const masteryChipAlgorithms = wrapper.find('#mastery-chip-algorithms');
    const masteryChipAlgorithmsText = masteryChipAlgorithms.text();
    expect(masteryChipAlgorithmsText).toContain('not asked yet');
  });

  it('shows no map for a survey, which has no bank to cover', async () => {
    const stats = makeDeveloperStats(surveyWithNoTagMastery);
    const wrapper = await mountStatsAndFlush({}, stats);

    const tagMasteryMap = wrapper.find('#tag-mastery-map');
    const tagMasteryMapShown = tagMasteryMap.exists();
    expect(tagMasteryMapShown).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Belief audit – QUIZ-082
// ---------------------------------------------------------------------------

describe('Statistics – belief audit', () => {
  it('shows the audit when the server sends one', async () => {
    const stats = makeDeveloperStats({
      beliefAudit: [{
        question: 'A question',
        folklore: 'A belief nothing supports',
        measuredInstead: 'What was measured',
        sources: [],
      }],
    });
    const wrapper = await mountStatsAndFlush({}, stats);

    const beliefAudit = wrapper.find('#belief-audit');
    const beliefAuditText = beliefAudit.text();
    expect(beliefAuditText).toContain('A belief nothing supports');
  });

  it('shows no audit at all for a bank that cites no research', async () => {
    const stats = makeDeveloperStats(bankWithNoBeliefAudit);
    const wrapper = await mountStatsAndFlush({}, stats);

    const beliefAudit = wrapper.find('#belief-audit');
    const beliefAuditShown = beliefAudit.exists();
    expect(beliefAuditShown).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Developer quiz – performance CSS classes
// ---------------------------------------------------------------------------

// The chip colours come from getPerformanceChipClass, src/quizzes/statistics-types.ts:118.
describe('Statistics – performance CSS classes', () => {
  it('colours a topic chip accent at 80% or more', async () => {
    const stats = makeDeveloperStats({
      tagPerformance: [{ tag: 'algorithms', correct: 8, total: 10, percentage: 80 }],
    });
    const wrapper = await mountStatsAndFlush({}, stats);
    const topicChipAlgorithms = wrapper.find('#topic-chip-algorithms');
    const topicChipAlgorithmsClasses = topicChipAlgorithms.classes();
    expect(topicChipAlgorithmsClasses).toContain('text-accent-hover');
  });

  it('colours a topic chip neutral from 60% to below 80%', async () => {
    const stats = makeDeveloperStats({
      tagPerformance: [{ tag: 'networking', correct: 6, total: 10, percentage: 60 }],
    });
    const wrapper = await mountStatsAndFlush({}, stats);
    const topicChipNetworking = wrapper.find('#topic-chip-networking');
    const topicChipNetworkingClasses = topicChipNetworking.classes();
    expect(topicChipNetworkingClasses).toContain('text-text-primary');
  });

  it('colours a topic chip amber from 40% to below 60%', async () => {
    const stats = makeDeveloperStats({
      tagPerformance: [{ tag: 'security', correct: 4, total: 10, percentage: 40 }],
    });
    const wrapper = await mountStatsAndFlush({}, stats);
    const topicChipSecurity = wrapper.find('#topic-chip-security');
    const topicChipSecurityClasses = topicChipSecurity.classes();
    expect(topicChipSecurityClasses).toContain('text-amber');
  });

  it('colours a topic chip error-red below 40%', async () => {
    const stats = makeDeveloperStats({
      tagPerformance: [{ tag: 'cloud', correct: 3, total: 10, percentage: 30 }],
    });
    const wrapper = await mountStatsAndFlush({}, stats);
    const topicChipCloud = wrapper.find('#topic-chip-cloud');
    const topicChipCloudClasses = topicChipCloud.classes();
    expect(topicChipCloudClasses).toContain('text-error-text');
  });
});

// ---------------------------------------------------------------------------
// MBTI quiz – personality type section
// ---------------------------------------------------------------------------

describe('Statistics – mbti personality type section', () => {
  it('shows the developer personality type section for mbti quiz', async () => {
    const stats = makeMBTIStats();
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain('Your Developer Personality Type');
  });

  it('does not show the personality type section for developer quiz', async () => {
    const stats = makeDeveloperStats();
    const wrapper = await mountStatsAndFlush({ questionerType: 'developer' }, stats);
    const text = wrapper.text();
    expect(text).not.toContain('Your Developer Personality Type');
  });

  it('displays the MBTI type code returned by the backend', async () => {
    const stats = makeMBTIStats({ personalityType: 'INTJ' });
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const mbtiTypeLarge = wrapper.find('#mbti-type-large');
    const mbtiTypeLargeText = mbtiTypeLarge.text();
    expect(mbtiTypeLargeText).toBe('INTJ');
  });

  it('displays the MBTI type name for a known type', async () => {
    const stats = makeMBTIStats({ personalityType: 'INTJ' });
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain('The Architect');
  });

  it('displays the MBTI type description for a known type', async () => {
    const stats = makeMBTIStats({ personalityType: 'INTJ' });
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain('optimize');
  });

  it('does not show the personality type section when personalityType is missing', async () => {
    const stats = makeMBTIStats({ personalityType: '' });
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).not.toContain('Your Developer Personality Type');
  });

  it('shows the AI disclaimer in the personality type section', async () => {
    const stats = makeMBTIStats();
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain('AI Simulated');
  });
});

// ---------------------------------------------------------------------------
// MBTI quiz – dimension breakdown
// ---------------------------------------------------------------------------

describe('Statistics – mbti dimension breakdown', () => {
  it('shows the personality dimensions section for mbti quiz', async () => {
    const stats = makeMBTIStats();
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain('Your Personality Dimensions');
  });

  it('does not show the personality dimensions section for developer quiz', async () => {
    const stats = makeDeveloperStats();
    const wrapper = await mountStatsAndFlush({ questionerType: 'developer' }, stats);
    const text = wrapper.text();
    expect(text).not.toContain('Your Personality Dimensions');
  });

  it('labels positive EI score as Extraverted', async () => {
    const stats = makeMBTIStats({ personalityScores: { EI: 3, NS: 0, TF: 0, JP: 0 } });
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain('Extraverted');
  });

  it('labels negative EI score as Introverted', async () => {
    const stats = makeMBTIStats({ personalityScores: { EI: -3, NS: 0, TF: 0, JP: 0 } });
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain('Introverted');
  });

  it('labels positive NS score as Intuitive', async () => {
    const stats = makeMBTIStats({ personalityScores: { EI: 0, NS: 2, TF: 0, JP: 0 } });
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain('Intuitive');
  });

  it('labels negative NS score as Sensing', async () => {
    const stats = makeMBTIStats({ personalityScores: { EI: 0, NS: -2, TF: 0, JP: 0 } });
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain('Sensing');
  });

  it('labels positive TF score as Thinking', async () => {
    const stats = makeMBTIStats({ personalityScores: { EI: 0, NS: 0, TF: 5, JP: 0 } });
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain('Thinking');
  });

  it('labels negative TF score as Feeling', async () => {
    const stats = makeMBTIStats({ personalityScores: { EI: 0, NS: 0, TF: -5, JP: 0 } });
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain('Feeling');
  });

  it('labels positive JP score as Judging', async () => {
    const stats = makeMBTIStats({ personalityScores: { EI: 0, NS: 0, TF: 0, JP: 1 } });
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain('Judging');
  });

  it('labels negative JP score as Perceiving', async () => {
    const stats = makeMBTIStats({ personalityScores: { EI: 0, NS: 0, TF: 0, JP: -1 } });
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain('Perceiving');
  });

  it('renders all four E/I, N/S, T/F, J/P dimension headings', async () => {
    const stats = makeMBTIStats();
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain('E/I');
    expect(text).toContain('N/S');
    expect(text).toContain('T/F');
    expect(text).toContain('J/P');
  });

  it('does not show the dimensions section when personalityScores is missing', async () => {
    const stats = makeMBTIStats({ personalityScores: undefined });
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).not.toContain('Your Personality Dimensions');
  });
});

// ---------------------------------------------------------------------------
// MBTI quiz – strongest/weakest areas and categories
// ---------------------------------------------------------------------------

describe('Statistics – mbti strongest, weakest and all categories', () => {
  it.each(['Your Strongest Areas', 'Areas to Explore', 'All Question Categories'])('shows "%s" for mbti quiz', async (heading) => {
    const stats = makeMBTIStats();
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain(heading);
  });

  it('does not show "Your Strongest Topics" label for mbti quiz', async () => {
    const stats = makeMBTIStats();
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).not.toContain('Your Strongest Topics');
  });

  it('does not show "Areas for Improvement" label for mbti quiz', async () => {
    const stats = makeMBTIStats();
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).not.toContain('Areas for Improvement');
  });

  it('renders the strongest area tag name for mbti quiz', async () => {
    const stats = makeMBTIStats({
      strongestTopics: [{ tag: 'Energy', correct: 6, total: 6, percentage: 100 }],
    });
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, stats);
    const text = wrapper.text();
    expect(text).toContain('Energy');
  });
});

// ---------------------------------------------------------------------------
// What a sitting is worth on its branch - QUIZ-149
// ---------------------------------------------------------------------------

describe('Statistics - net MMR', () => {
  it('shows what the sitting earned when the server sends it', async () => {
    const stats = makeDeveloperStats({ netMmr: 1650 });
    const wrapper = await mountStatsAndFlush({}, stats);

    const netMmrPositive = wrapper.find('#net-mmr-positive');
    const netMmrPositiveText = netMmrPositive.text();
    expect(netMmrPositiveText).toContain('+1650');
  });

  it('shows a losing sitting as a loss rather than hiding it', async () => {
    const stats = makeDeveloperStats({ netMmr: -300 });
    const wrapper = await mountStatsAndFlush({}, stats);

    const netMmrNegative = wrapper.find('#net-mmr-negative');
    const netMmrNegativeText = netMmrNegative.text();
    expect(netMmrNegativeText).toContain('-300');
  });

  // Zero is a real result, not an absent one: it is what a sitting that won and
  // lost the same amount is worth.
  it('shows a net of zero rather than treating it as missing', async () => {
    const stats = makeDeveloperStats({ netMmr: 0 });
    const wrapper = await mountStatsAndFlush({}, stats);

    const netMmrPositive = wrapper.find('#net-mmr-positive');
    const netMmrPositiveText = netMmrPositive.text();
    expect(netMmrPositiveText).toContain('+0');
  });

  it('shows nothing for a sitting the server sent no net for', async () => {
    const stats = makeDeveloperStats();
    const wrapper = await mountStatsAndFlush({}, stats);

    const netMmrPositive = wrapper.find('#net-mmr-positive');
    const netMmrPositiveShown = netMmrPositive.exists();
    expect(netMmrPositiveShown).toBe(false);
    const netMmrNegative = wrapper.find('#net-mmr-negative');
    const netMmrNegativeShown = netMmrNegative.exists();
    expect(netMmrNegativeShown).toBe(false);
  });
});
