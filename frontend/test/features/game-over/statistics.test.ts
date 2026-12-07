import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import Statistics from '../../../src/features/game-over/Statistics.vue';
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
  questionerType?: 'developer' | 'mbti' | 'system-design' | 'devops' | 'agile' | 'security' | 'frontend' | 'code-quality' | 'software-testing' | 'work-style' | 'leadership' | 'folklore' | 'grade-the-claim' | 'databases' | 'api-design' | 'concurrency' | 'observability' | 'llm-fundamentals' | 'ai-workflow' | 'prompting' | 'context-retrieval' | 'llm-evaluation' | 'llm-apis' | 'ai-code-review' | 'ai-governance' | 'agentic-coding' | 'ai-security' | 'vibe-coding' | 'agent-specs';
}

const statisticsProperties = ({
  show = true,
  sessionId = SESSION,
  hostAddress = HOST,
  questionerType = 'developer',
}: MountOptions = {}) => ({ show, sessionId, hostAddress, questionerType });

const mountStats = (options: MountOptions = {}) => {
  const properties = statisticsProperties(options);
  return mount(Statistics, { props: properties });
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
  return mountAndFlush(Statistics, statisticsProperties(options));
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
    expect(statisticsModal.exists()).toBe(true);
  });

  it('does not render the modal when show is false', () => {
    mockFetchJson(makeDeveloperStats());
    const wrapper = mountStats({ show: false });
    const statisticsModal = wrapper.find('#statistics-modal');
    expect(statisticsModal.exists()).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Fetch – URL construction
// ---------------------------------------------------------------------------

describe('Statistics – fetchStatistics URL', () => {
  beforeEach(() => {
    mockFetchJson(makeDeveloperStats());
  });

  it('calls fetch once when show is true on mount', async () => {
    mountStats({ show: true });
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('does not call fetch when show is false', () => {
    mountStats({ show: false });
    expect(vi.mocked(fetch)).not.toHaveBeenCalled();
  });

  it('calls the statistics endpoint', async () => {
    mountStats({ show: true });
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('/api/statistics'));
  });

  it('includes the session id in the URL', async () => {
    mountStats({ show: true, sessionId: 'session-99' });
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('session_id=session-99'));
  });

  it('uses the hostAddress prop as the base URL', async () => {
    mountStats({ show: true, hostAddress: 'https://custom.host' });
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(expect.stringContaining('https://custom.host'));
  });

  it('constructs the full statistics URL correctly', async () => {
    mountStats({ show: true });
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/statistics?session_id=${SESSION}`,
    );
  });

  it('re-fetches statistics when show toggles from false to true', async () => {
    const wrapper = mountStats({ show: false });
    expect(vi.mocked(fetch)).not.toHaveBeenCalled();

    await wrapper.setProps({ show: true });
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('calls fetch a second time when show toggles off then on again', async () => {
    const wrapper = mountStats({ show: true });
    await flushPromises();

    await wrapper.setProps({ show: false });
    await wrapper.setProps({ show: true });
    await flushPromises();

    expect(vi.mocked(fetch)).toHaveBeenCalledTimes(2);
  });
});

// ---------------------------------------------------------------------------
// Loading state
// ---------------------------------------------------------------------------

describe('Statistics – loading state', () => {
  it('shows "Loading statistics..." while fetch is in flight', () => {
    const neverResolves = new Promise(() => {});
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(neverResolves));
    const wrapper = mountStats({ show: true });
    expect(wrapper.text()).toContain('Loading statistics...');
  });

  it('hides the loading message after fetch resolves', async () => {
    const wrapper = await mountStatsAndFlush({ show: true });
    expect(wrapper.text()).not.toContain('Loading statistics...');
  });
});

// ---------------------------------------------------------------------------
// close event
// ---------------------------------------------------------------------------

describe('Statistics – close event', () => {
  it('emits close when the overlay backdrop is clicked', async () => {
    const wrapper = await mountStatsAndFlush({ show: true });
    await wrapper.find('#statistics-overlay').trigger('click');
    expect(wrapper.emitted('close')).toEqual([[]]);
  });

  it('emits close when the ✕ close button is clicked', async () => {
    const wrapper = await mountStatsAndFlush({ show: true });
    await wrapper.find('#close-button').trigger('click');
    expect(wrapper.emitted('close')).toEqual([[]]);
  });

  it('emits close exactly once per button click', async () => {
    const wrapper = await mountStatsAndFlush({ show: true });
    await wrapper.find('#close-button').trigger('click');
    expect(wrapper.emitted('close')).toHaveLength(1);
  });

  it('does not emit close when clicking inside the modal content', async () => {
    const wrapper = await mountStatsAndFlush({ show: true });
    await wrapper.find('#statistics-modal').trigger('click');
    expect(wrapper.emitted('close')).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// Developer quiz – overall performance section
// ---------------------------------------------------------------------------

describe('Statistics – developer overall performance section', () => {
  it('shows the overall performance section for developer quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'developer' });
    expect(wrapper.text()).toContain('Overall Performance');
  });

  it('does not show the overall performance section for mbti quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats());
    expect(wrapper.text()).not.toContain('Overall Performance');
  });

  it('renders the correct/total questions answered from the backend', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({ correctAnswers: 7, totalAttempts: 10 }));
    expect(wrapper.text()).toContain('7/10');
  });

  it('renders the accuracy rate from the backend', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({ accuracyRate: 70 }));
    expect(wrapper.text()).toContain('70.0%');
  });

  it('renders a positive MMR with a + prefix', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({ totalMmrGained: 150 }));
    expect(wrapper.text()).toContain('+150');
  });

  it('renders a negative MMR without a + prefix', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({ totalMmrGained: -50 }));
    expect(wrapper.text()).toContain('-50');
    expect(wrapper.text()).not.toContain('+-50');
  });

  it('applies the positive CSS class to a positive MMR value', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({ totalMmrGained: 150 }));
    const mmrValuePositive = wrapper.find('#mmr-value-positive');
    expect(mmrValuePositive.exists()).toBe(true);
  });

  it('applies the negative CSS class to a negative MMR value', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({ totalMmrGained: -50 }));
    const mmrValueNegative = wrapper.find('#mmr-value-negative');
    expect(mmrValueNegative.exists()).toBe(true);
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
    expect(wrapper.text()).toContain(shown);
  });

  it('does not show the difficulty breakdown for mbti quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats());
    expect(wrapper.text()).not.toContain('Performance by Difficulty');
  });

  it('shows no rank name in the difficulty breakdown', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'developer' });
    expect(wrapper.text()).not.toContain('Junior Developer');
  });

  it('shows the score for each difficulty', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({
      difficultyBreakdown: { easy: { correct: 3, total: 3, percentage: 100 } },
    }));
    expect(wrapper.text()).toContain('3/3');
  });

  it('shows the percentage for each difficulty', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({
      difficultyBreakdown: { easy: { correct: 3, total: 3, percentage: 100 } },
    }));
    expect(wrapper.text()).toContain('100.0%');
  });
});

// ---------------------------------------------------------------------------
// Developer quiz – strongest/weakest topics
// ---------------------------------------------------------------------------

describe('Statistics – developer strongest and weakest topics', () => {
  it('shows the strongest topics section for developer quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'developer' });
    expect(wrapper.text()).toContain('Your Strongest Topics');
  });

  it('shows the weakest topics section for developer quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'developer' });
    expect(wrapper.text()).toContain('Areas for Improvement');
  });

  it('renders the strongest topic tag name', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({
      strongestTopics: [{ tag: 'algorithms', correct: 4, total: 5, percentage: 80 }],
    }));
    expect(wrapper.text()).toContain('algorithms');
  });

  it('renders the weakest topic tag name', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({
      weakestTopics: [{ tag: 'databases', correct: 1, total: 3, percentage: 33 }],
    }));
    expect(wrapper.text()).toContain('databases');
  });

  it('does not show the strongest topics section when the list is empty', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({ strongestTopics: [] }));
    expect(wrapper.text()).not.toContain('Your Strongest Topics');
  });

  it('does not show the weakest topics section when the list is empty', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({ weakestTopics: [] }));
    expect(wrapper.text()).not.toContain('Areas for Improvement');
  });
});

// ---------------------------------------------------------------------------
// Developer quiz – all topics
// ---------------------------------------------------------------------------

describe('Statistics – developer all topics section', () => {
  it('shows the all topics section for developer quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'developer' });
    expect(wrapper.text()).toContain('All Topics Covered');
  });

  it('does not show the all topics section when the list is empty', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({ tagPerformance: [] }));
    expect(wrapper.text()).not.toContain('All Topics Covered');
  });

  it('renders each tag name in the all topics section', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({
      tagPerformance: [{ tag: 'algorithms', correct: 4, total: 5, percentage: 80 }],
    }));
    const chipNameAlgorithms = wrapper.find('#chip-name-algorithms');
    expect(chipNameAlgorithms.text()).toBe('algorithms');
  });
});

// ---------------------------------------------------------------------------
// Mastery map – QUIZ-076
// ---------------------------------------------------------------------------

describe('Statistics – mastery map', () => {
  it('shows the map beside the quiz panel when the server sends one', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({
      tagMastery: [{ tag: 'algorithms', questions: 4, covered: 0, correct: 0, untouched: true }],
    }));

    const tagMasteryMap = wrapper.find('#tag-mastery-map');
    expect(tagMasteryMap.exists()).toBe(true);
    const masteryChipAlgorithms = wrapper.find('#mastery-chip-algorithms');
    expect(masteryChipAlgorithms.text()).toContain('not asked yet');
  });

  it('shows no map for a survey, which has no bank to cover', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats(surveyWithNoTagMastery));

    const tagMasteryMap = wrapper.find('#tag-mastery-map');
    expect(tagMasteryMap.exists()).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Belief audit – QUIZ-082
// ---------------------------------------------------------------------------

describe('Statistics – belief audit', () => {
  it('shows the audit when the server sends one', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({
      beliefAudit: [{
        question: 'A question',
        folklore: 'A belief nothing supports',
        measuredInstead: 'What was measured',
        sources: [],
      }],
    }));

    const beliefAudit = wrapper.find('#belief-audit');
    expect(beliefAudit.text()).toContain('A belief nothing supports');
  });

  it('shows no audit at all for a bank that cites no research', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats(bankWithNoBeliefAudit));

    const beliefAudit = wrapper.find('#belief-audit');
    expect(beliefAudit.exists()).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Developer quiz – performance CSS classes
// ---------------------------------------------------------------------------

// The chip colours come from getPerformanceChipClass, src/quizzes/statistics-types.ts:118.
describe('Statistics – performance CSS classes', () => {
  it('colours a topic chip sage at 80% or more', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({
      tagPerformance: [{ tag: 'algorithms', correct: 8, total: 10, percentage: 80 }],
    }));
    const topicChipAlgorithms = wrapper.find('#topic-chip-algorithms');
    expect(topicChipAlgorithms.classes()).toContain('text-sage-hover');
  });

  it('colours a topic chip neutral from 60% to below 80%', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({
      tagPerformance: [{ tag: 'networking', correct: 6, total: 10, percentage: 60 }],
    }));
    const topicChipNetworking = wrapper.find('#topic-chip-networking');
    expect(topicChipNetworking.classes()).toContain('text-text-primary');
  });

  it('colours a topic chip amber from 40% to below 60%', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({
      tagPerformance: [{ tag: 'security', correct: 4, total: 10, percentage: 40 }],
    }));
    const topicChipSecurity = wrapper.find('#topic-chip-security');
    expect(topicChipSecurity.classes()).toContain('text-amber');
  });

  it('colours a topic chip error-red below 40%', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({
      tagPerformance: [{ tag: 'cloud', correct: 3, total: 10, percentage: 30 }],
    }));
    const topicChipCloud = wrapper.find('#topic-chip-cloud');
    expect(topicChipCloud.classes()).toContain('text-error-text');
  });
});

// ---------------------------------------------------------------------------
// MBTI quiz – personality type section
// ---------------------------------------------------------------------------

describe('Statistics – mbti personality type section', () => {
  it('shows the developer personality type section for mbti quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats());
    expect(wrapper.text()).toContain('Your Developer Personality Type');
  });

  it('does not show the personality type section for developer quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'developer' }, makeDeveloperStats());
    expect(wrapper.text()).not.toContain('Your Developer Personality Type');
  });

  it('displays the MBTI type code returned by the backend', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats({ personalityType: 'INTJ' }));
    const mbtiTypeLarge = wrapper.find('#mbti-type-large');
    expect(mbtiTypeLarge.text()).toBe('INTJ');
  });

  it('displays the MBTI type name for a known type', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats({ personalityType: 'INTJ' }));
    expect(wrapper.text()).toContain('The Architect');
  });

  it('displays the MBTI type description for a known type', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats({ personalityType: 'INTJ' }));
    expect(wrapper.text()).toContain('optimize');
  });

  it('does not show the personality type section when personalityType is missing', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats({ personalityType: '' }));
    expect(wrapper.text()).not.toContain('Your Developer Personality Type');
  });

  it('shows the AI disclaimer in the personality type section', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats());
    expect(wrapper.text()).toContain('AI Simulated');
  });
});

// ---------------------------------------------------------------------------
// MBTI quiz – dimension breakdown
// ---------------------------------------------------------------------------

describe('Statistics – mbti dimension breakdown', () => {
  it('shows the personality dimensions section for mbti quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats());
    expect(wrapper.text()).toContain('Your Personality Dimensions');
  });

  it('does not show the personality dimensions section for developer quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'developer' }, makeDeveloperStats());
    expect(wrapper.text()).not.toContain('Your Personality Dimensions');
  });

  it('labels positive EI score as Extraverted', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats({ personalityScores: { EI: 3, NS: 0, TF: 0, JP: 0 } }));
    expect(wrapper.text()).toContain('Extraverted');
  });

  it('labels negative EI score as Introverted', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats({ personalityScores: { EI: -3, NS: 0, TF: 0, JP: 0 } }));
    expect(wrapper.text()).toContain('Introverted');
  });

  it('labels positive NS score as Intuitive', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats({ personalityScores: { EI: 0, NS: 2, TF: 0, JP: 0 } }));
    expect(wrapper.text()).toContain('Intuitive');
  });

  it('labels negative NS score as Sensing', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats({ personalityScores: { EI: 0, NS: -2, TF: 0, JP: 0 } }));
    expect(wrapper.text()).toContain('Sensing');
  });

  it('labels positive TF score as Thinking', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats({ personalityScores: { EI: 0, NS: 0, TF: 5, JP: 0 } }));
    expect(wrapper.text()).toContain('Thinking');
  });

  it('labels negative TF score as Feeling', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats({ personalityScores: { EI: 0, NS: 0, TF: -5, JP: 0 } }));
    expect(wrapper.text()).toContain('Feeling');
  });

  it('labels positive JP score as Judging', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats({ personalityScores: { EI: 0, NS: 0, TF: 0, JP: 1 } }));
    expect(wrapper.text()).toContain('Judging');
  });

  it('labels negative JP score as Perceiving', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats({ personalityScores: { EI: 0, NS: 0, TF: 0, JP: -1 } }));
    expect(wrapper.text()).toContain('Perceiving');
  });

  it('renders all four E/I, N/S, T/F, J/P dimension headings', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats());
    const text = wrapper.text();
    expect(text).toContain('E/I');
    expect(text).toContain('N/S');
    expect(text).toContain('T/F');
    expect(text).toContain('J/P');
  });

  it('does not show the dimensions section when personalityScores is missing', async () => {
    const wrapper = await mountStatsAndFlush(
      { questionerType: 'mbti' },
      makeMBTIStats({ personalityScores: undefined }),
    );
    expect(wrapper.text()).not.toContain('Your Personality Dimensions');
  });
});

// ---------------------------------------------------------------------------
// MBTI quiz – strongest/weakest areas and categories
// ---------------------------------------------------------------------------

describe('Statistics – mbti strongest, weakest and all categories', () => {
  it.each(['Your Strongest Areas', 'Areas to Explore', 'All Question Categories'])('shows "%s" for mbti quiz', async (heading) => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats());
    expect(wrapper.text()).toContain(heading);
  });

  it('does not show "Your Strongest Topics" label for mbti quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats());
    expect(wrapper.text()).not.toContain('Your Strongest Topics');
  });

  it('does not show "Areas for Improvement" label for mbti quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats());
    expect(wrapper.text()).not.toContain('Areas for Improvement');
  });

  it('renders the strongest area tag name for mbti quiz', async () => {
    const wrapper = await mountStatsAndFlush({ questionerType: 'mbti' }, makeMBTIStats({
      strongestTopics: [{ tag: 'Energy', correct: 6, total: 6, percentage: 100 }],
    }));
    expect(wrapper.text()).toContain('Energy');
  });
});

// ---------------------------------------------------------------------------
// What a sitting is worth on its branch - QUIZ-149
// ---------------------------------------------------------------------------

describe('Statistics - net MMR', () => {
  it('shows what the sitting earned when the server sends it', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({ netMmr: 1650 }));

    const netMmrPositive = wrapper.find('#net-mmr-positive');
    expect(netMmrPositive.text()).toContain('+1650');
  });

  it('shows a losing sitting as a loss rather than hiding it', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({ netMmr: -300 }));

    const netMmrNegative = wrapper.find('#net-mmr-negative');
    expect(netMmrNegative.text()).toContain('-300');
  });

  // Zero is a real result, not an absent one: it is what a sitting that won and
  // lost the same amount is worth.
  it('shows a net of zero rather than treating it as missing', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats({ netMmr: 0 }));

    const netMmrPositive = wrapper.find('#net-mmr-positive');
    expect(netMmrPositive.text()).toContain('+0');
  });

  it('shows nothing for a sitting the server sent no net for', async () => {
    const wrapper = await mountStatsAndFlush({}, makeDeveloperStats());

    const netMmrPositive = wrapper.find('#net-mmr-positive');
    expect(netMmrPositive.exists()).toBe(false);
    const netMmrNegative = wrapper.find('#net-mmr-negative');
    expect(netMmrNegative.exists()).toBe(false);
  });
});
