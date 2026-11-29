import { describe, it, expect, afterEach, vi } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import LessonPage from '../../../src/features/lessons/LessonPage.vue';
import { HOST } from '../../support/api';
import { mockFetchByPath, mockFetchHolding, mockFetchJson, mockFetchRejected, mockFetchStatus } from '../../support/fetch-stubs';
import { mountAndFlush } from '../../support/mounting';
import { lastLesson } from '../../fixtures/api.json';
import { noHistoryState } from '../../fixtures/browser.json';

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

const claim = (grade: string) => ({
  claimId: 'agentic_coding-26',
  claim: 'Tool selection degrades as the set of visible tools grows',
  grade,
  boundary: '',
  sources: [{ n: 1, title: 'A Study', url: 'https://example.com/study', authors: 'A. Author', year: 2026 }],
});

const finding = (heading: string, text: string) => ({
  heading, text, claimId: 'agentic_coding-26', check: { statement: `${heading}?`, verdict: 'True' }, badge: `${heading} badge`,
});

// Seven steps: two findings in place of the why and evidence pages of the old format. QUIZ-744.
const LESSON = {
  id: 'tool-selection',
  area: 'agentic_coding',
  title: 'How an agent chooses a tool',
  claimIds: ['agentic_coding-26'],
  headings: {
    idea: 'The Problem',
    show: 'What the Agent Sees',
    apply: 'What We Can Do',
    close: 'The Short Version',
  },
  idea: 'An agent reads every tool that it can see.',
  show: {
    illustrative: true,
    alt: 'With 80 tools visible, 7 tools search code.',
    graphic: { kind: 'table', columns: ['a'], rows: [['b']] },
  },
  findings: [finding('Why It Happens', 'Many tools do almost the same job.'), finding('What the Studies Measured', 'Two studies measured it.')],
  applyIntro: 'Two steps follow.',
  apply: [
    { text: 'Merge tools that do the same job.', claimId: 'agentic_coding-26' },
    { text: 'Rewrite each description.' },
  ],
  close: 'An agent picks from what it sees.',
  order: ['idea', 'show', 'findings', 'apply', 'close', 'sources'],
  claims: [claim('strong')],
  questionCount: 1,
  branchId: 'agentic-coding',
  trackId: 'ai-assisted-developer',
  ...lastLesson,
};

const GAME = {
  heading: 'Paraphrase Roulette', question: 'Q', unit: '%', finding: 'F', claimId: 'agentic_coding-26', illustrative: true,
  rounds: [{ task: 't', options: [{ text: 'A', value: 1 }, { text: 'B', value: 2 }] }],
};

// Eight steps: the game after the idea.
const GAME_LESSON = { ...LESSON, game: GAME, order: ['idea', 'game', 'show', 'findings', 'apply', 'close', 'sources'] };

const mountLesson = (step = 1) => mountAndFlush(LessonPage, { hostAddress: HOST, lessonId: 'tool-selection', step });

const progressPosts = () => vi.mocked(fetch).mock.calls.filter(([url]) => String(url).includes('/progress'));

const guessOnStepTwo = async (wrapper: Awaited<ReturnType<typeof mountLesson>>, guess: number) => {
  await wrapper.find('.gap-slider').setValue(guess);
  await wrapper.find('.gap-lock').trigger('click');
};

describe('LessonPage', () => {
  it('lists the graded steps, then shows the step without a claim as the takeaway', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(5);

    expect(wrapper.findAll('.lesson-apply li').map(step => step.text())).toEqual(['Merge tools that do the same job.']);
    expect(wrapper.findAll('.lesson-takeaway h3, .lesson-takeaway p').map(part => part.text())).toEqual([
      'So what do you do?',
      'Rewrite each description.',
      'Our conclusion from the findings above. No study tested it directly.',
    ]);
    expect(wrapper.findAll('.lesson-apply input')).toHaveLength(0);
  });

  it('shows no takeaway for a lesson whose steps all have a claim', async () => {
    mockFetchJson({ ...LESSON, apply: [LESSON.apply[0]] });

    const wrapper = await mountLesson(5);

    expect(wrapper.findAll('.lesson-takeaway')).toHaveLength(0);
  });

  it('shows a graded step with a headline as the headline, with the step text behind it', async () => {
    mockFetchJson({ ...LESSON, apply: [{ ...LESSON.apply[0], headline: 'Merge duplicate tools' }, LESSON.apply[1]] });

    const wrapper = await mountLesson(5);

    expect(wrapper.find('.lesson-apply li summary').text()).toBe('Merge duplicate tools');
    expect(wrapper.find('.lesson-apply li .step-text').text()).toBe('Merge tools that do the same job.');
  });

  it('shows a boss fight and the not-covered note in place of the close', async () => {
    const question = { claimId: 'agentic_coding-26', setup: '', question: 'Which tool?', options: ['A', 'B'], answer: 0, explanation: '' };
    const bossFight = { notCovered: 'This lesson does not cover memory.', seeLessonId: 'agent-memory' };
    mockFetchJson({ ...LESSON, close: undefined, bossFight, questions: [question] });

    const wrapper = await mountLesson(6);

    expect(wrapper.find('.lesson-close .boss-question').text()).toBe('Which tool?');
    expect(wrapper.find('.lesson-not-covered').text()).toBe('This lesson does not cover memory. Read that lesson');
    expect(wrapper.find('.lesson-not-covered a').attributes('href')).toBe('?lesson=agent-memory');
  });

  // QUIZ-706.
  it('names the step navigation and says that a source opens a new tab', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(7);

    expect(wrapper.find('nav').attributes('aria-label')).toBe('Lesson steps');
    expect(wrapper.find('.lesson-sources li a').text()).toBe('A Study (opens in a new tab)');
  });

  it('labels a contested claim as disagreement', async () => {
    mockFetchJson({ ...LESSON, claims: [claim('contested')] });

    const wrapper = await mountLesson(7);

    expect(wrapper.text()).toContain('The evidence disagrees');
  });

  it('shows the question count and the link to the track', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(7);

    expect(wrapper.find('.lesson-questions').text()).toBe('Backs 1 quiz question');
    expect(wrapper.find('a.lesson-back').attributes('href')).toBe('?track=ai-assisted-developer');
  });

  it('shows the stored myth heading on the step after the findings', async () => {
    const myth = { claimId: 'agentic_coding-31', heading: 'The Myth of the Everything Agent', text: 'A myth.' };
    mockFetchJson({ ...LESSON, myth, order: ['idea', 'show', 'findings', 'myth', 'apply', 'close', 'sources'] });

    const wrapper = await mountLesson(5);

    expect(wrapper.findAll('h1').map(heading => heading.text())).toEqual(['The Myth of the Everything Agent']);
    expect(wrapper.find('.lesson-step-count').text()).toBe('Step 5 of 8');
  });

  // QUIZ-682. One main heading: the step's. The lesson title sits above it as a line.
  it('makes the step heading the one h1 and shows the lesson title above it', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(1);

    expect(wrapper.findAll('h1').map(heading => heading.text())).toEqual(['The Problem']);
    expect(wrapper.find('.lesson-title').text()).toBe('How an agent chooses a tool');
  });

  it('shows the game as its own step after the idea', async () => {
    mockFetchJson(GAME_LESSON);

    const wrapper = await mountLesson(2);

    expect(wrapper.findAll('h2').map(heading => heading.text())).toEqual(['Paraphrase Roulette']);
    expect(wrapper.find('.lesson-step-count').text()).toBe('Step 2 of 8');
  });

  it('shows the gap guesser as its own step after the show step', async () => {
    const gapGuesser = { heading: 'Gap Guesser', rounds: [{ question: 'Q', min: 0, max: 10, low: 5, high: 5, unit: '%', claimId: 'agentic_coding-26', reveal: 'R' }] };
    mockFetchJson({ ...LESSON, gapGuesser, order: ['idea', 'show', 'gapGuesser', 'findings', 'apply', 'close', 'sources'] });

    const wrapper = await mountLesson(3);

    expect(wrapper.findAll('h2').map(heading => heading.text())).toEqual(['Gap Guesser']);
  });

  it('shows the detective case as its own step after the findings', async () => {
    const detective = { heading: 'Detective Case', case: 'C', clues: [], suspects: ['A'], culprit: 0, solution: 'S', illustrative: true };
    mockFetchJson({ ...LESSON, detective, order: ['idea', 'show', 'findings', 'detective', 'apply', 'close', 'sources'] });

    const wrapper = await mountLesson(5);

    expect(wrapper.findAll('h2').map(heading => heading.text())).toEqual(['Detective Case']);
  });

  it('shows the ship-it game as its own step after the apply step', async () => {
    const shipIt = { heading: 'Ship It', scenario: 'S', options: [{ text: 'Run it.', feedback: 'F' }] };
    mockFetchJson({ ...LESSON, shipIt, order: ['idea', 'show', 'findings', 'apply', 'shipIt', 'close', 'sources'] });

    const wrapper = await mountLesson(6);

    expect(wrapper.findAll('h2').map(heading => heading.text())).toEqual(['Ship It']);
  });

  it('links the step before and the step after', async () => {
    mockFetchJson(GAME_LESSON);

    const wrapper = await mountLesson(2);

    expect(wrapper.find('.lesson-step-back').attributes('href')).toBe('?lesson=tool-selection&step=1');
    expect(wrapper.find('.lesson-step-next').attributes('href')).toBe('?lesson=tool-selection&step=3');
  });

  // QUIZ-672. One filled button: the game's own until it shows its finding, then the page's.
  it('keeps the page Next secondary until the game on the step finishes', async () => {
    mockFetchJson(GAME_LESSON);

    const wrapper = await mountLesson(2);
    expect(wrapper.find('.lesson-step-next').classes()).toContain('app-button--secondary');

    await wrapper.find('.game-option').trigger('click');
    await wrapper.find('.game-next').trigger('click');

    expect(wrapper.find('.lesson-step-next').classes()).toContain('app-button--primary');
  });

  // QUIZ-673. A step change is a history entry, not a page load, so the game keeps its state.
  it('keeps a game answered when the learner goes Next and then Back', async () => {
    mockFetchJson(GAME_LESSON);
    const wrapper = await mountLesson(2);
    await wrapper.find('.game-option').trigger('click');

    await wrapper.find('.lesson-step-next').trigger('click', { button: 0 });
    await wrapper.find('.lesson-step-back').trigger('click', { button: 0 });

    expect(globalThis.location.search).toBe('?lesson=tool-selection&step=2');
    expect(wrapper.find('.lesson-step-count').text()).toBe('Step 2 of 8');
    expect(wrapper.findAll('.game-value').map(value => value.text())).toEqual(['(1%)', '(2%)']);
    expect(vi.mocked(fetch).mock.calls.filter(([url]) => !String(url).includes('/progress'))).toHaveLength(1);
  });

  it('shows the step that the browser Back button returns to', async () => {
    mockFetchJson(GAME_LESSON);
    const wrapper = await mountLesson(2);

    globalThis.history.pushState(noHistoryState,'', '?lesson=tool-selection&step=1');
    globalThis.dispatchEvent(new PopStateEvent('popstate'));
    await flushPromises();

    expect(wrapper.find('.lesson-step-count').text()).toBe('Step 1 of 8');
  });

  it('fills the page Next on a step with no game', async () => {
    mockFetchJson(GAME_LESSON);

    const wrapper = await mountLesson(1);

    expect(wrapper.find('.lesson-step-next').classes()).toContain('app-button--primary');
  });

  it('shows no back link on the first step and no next link on the last', async () => {
    mockFetchJson(GAME_LESSON);

    const first = await mountLesson(1);
    const last = await mountLesson(8);

    expect(first.findAll('.lesson-step-back')).toHaveLength(0);
    expect(last.findAll('.lesson-step-next')).toHaveLength(0);
    expect(last.findAll('h1').map(heading => heading.text())).toEqual(['Sources']);
  });

  // QUIZ-657. Eight steps with a game: the last is Sources.
  it('leads the last step to the next lesson in the reading order', async () => {
    mockFetchJson({ ...GAME_LESSON, nextLesson: { id: 'tool-returns-and-server-claims', title: 'What a tool returns' } });

    const wrapper = await mountLesson(8);

    const link = wrapper.find('.lesson-next-lesson');
    expect(link.attributes('href')).toBe('?lesson=tool-returns-and-server-claims');
    expect(link.text()).toBe('Next lesson: What a tool returns →');
  });

  // QUIZ-681. The way on before the sources, and only one link that starts with "Back".
  it('puts the next-lesson button before the sources and says Back once', async () => {
    mockFetchJson({ ...GAME_LESSON, nextLesson: { id: 'tool-returns-and-server-claims', title: 'What a tool returns' } });

    const wrapper = await mountLesson(8);

    expect(wrapper.findAll('.lesson-next-lesson, .lesson-sources p').map(element => element.text()))
      .toEqual(['Next lesson: What a tool returns →', 'Tool selection degrades as the set of visible tools grows']);
    expect(wrapper.findAll('a').map(link => link.text()).filter(text => /^(← )?Back/.test(text))).toEqual(['← Back']);
  });

  it('shows no next-lesson link before the last step', async () => {
    mockFetchJson({ ...GAME_LESSON, nextLesson: { id: 'tool-returns-and-server-claims', title: 'What a tool returns' } });

    const wrapper = await mountLesson(7);

    expect(wrapper.findAll('.lesson-next-lesson')).toHaveLength(0);
  });

  // QUIZ-676. The last lesson ends the branch, and the filled button goes back to the track.
  it('says the branch is finished on the last lesson of an area', async () => {
    mockFetchJson({ ...GAME_LESSON, ...lastLesson });

    const wrapper = await mountLesson(8);

    expect(wrapper.findAll('.lesson-next-lesson')).toHaveLength(0);
    expect(wrapper.find('.lesson-branch-finished').text()).toBe('You finished the last lesson in this branch.');
    expect(wrapper.find('.lesson-back').classes()).toContain('app-button--primary');
    expect(wrapper.find('.lesson-back').text()).toBe('Go to the track');
  });

  it('keeps the way back a text link while a next lesson follows', async () => {
    mockFetchJson({ ...GAME_LESSON, nextLesson: { id: 'tool-returns-and-server-claims', title: 'What a tool returns' } });

    const wrapper = await mountLesson(8);

    expect(wrapper.findAll('.lesson-branch-finished')).toHaveLength(0);
    expect(wrapper.find('.lesson-back').classes()).toEqual(['lesson-back', 'text-sage', 'underline']);
  });

  // QUIZ-658. Eight steps with a game: the last is Sources.

  it('records the lesson as completed when the last step page loads', async () => {
    mockFetchJson(GAME_LESSON);

    await mountLesson(8);

    expect(progressPosts().map(([url, init]) => [String(url).split('?', 1)[0], init?.method, init?.body]))
      .toEqual([[`${HOST}/api/lessons/tool-selection/progress`, 'POST', '{"completed":true}']]);
  });

  // QUIZ-660.
  it('records the lesson as started on a step page before the last', async () => {
    mockFetchJson(GAME_LESSON);

    await mountLesson(7);

    expect(progressPosts().map(([, init]) => init?.body)).toEqual(['{"completed":false}']);
  });

  // QUIZ-674. Seven steps with no game: the close step is the sixth.
  const BOSS_LESSON = {
    ...LESSON,
    close: undefined,
    bossFight: { notCovered: 'This lesson does not cover memory.', seeLessonId: 'agent-memory' },
    questions: [{ claimId: 'agentic_coding-26', setup: '', question: 'Which tool?', options: ['A', 'B'], answer: 0, explanation: '' }],
  };

  it('records the lesson as completed when the learner finishes the boss fight', async () => {
    mockFetchJson(BOSS_LESSON);
    const wrapper = await mountLesson(6);

    await wrapper.find('.boss-option').trigger('click');
    await wrapper.find('.boss-next').trigger('click');

    expect(progressPosts().map(([, init]) => init?.body)).toEqual(['{"completed":false}', '{"completed":true}']);
  });

  // QUIZ-691. The list of the area holds the title.
  it('names the lesson that the not-covered link opens', async () => {
    mockFetchByPath({ '/api/lessons?area=': { lessons: [{ id: 'agent-memory', title: 'What agent memory keeps' }] } }, BOSS_LESSON);

    const wrapper = await mountLesson(6);

    expect(wrapper.find('.lesson-not-covered a').text()).toBe('Read “What agent memory keeps”');
  });

  it('shows no not-covered link when it opens the next lesson', async () => {
    mockFetchJson({ ...BOSS_LESSON, nextLesson: { id: 'agent-memory', title: 'What agent memory keeps' } });

    const wrapper = await mountLesson(6);

    expect(wrapper.findAll('.lesson-not-covered a')).toHaveLength(0);
  });

  it('records the lesson as completed when the learner leaves through "Read that lesson"', async () => {
    mockFetchJson(BOSS_LESSON);
    const wrapper = await mountLesson(6);

    await wrapper.find('.lesson-not-covered a').trigger('click');

    expect(progressPosts().map(([, init]) => init?.body)).toEqual(['{"completed":false}', '{"completed":true}']);
  });

  // QUIZ-675. LessonList reads the step back from this key.
  it('stores the step that the learner is on', async () => {
    mockFetchJson(GAME_LESSON);
    const wrapper = await mountLesson(2);

    await wrapper.find('.lesson-step-next').trigger('click', { button: 0 });

    expect(localStorage.getItem('quiz.lessonStep.tool-selection')).toBe('3');
  });

  it('shows the first step for a step past the end', async () => {
    mockFetchJson(GAME_LESSON);

    const wrapper = await mountLesson(40);

    expect(wrapper.find('.lesson-step-count').text()).toBe('Step 1 of 8');
    expect(wrapper.findAll('h1').map(heading => heading.text())).toEqual(['The Problem']);
  });

  it('shows a lesson with no game as step pages too', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(3);

    expect(wrapper.findAll('h1').map(heading => heading.text())).toEqual(['Why It Happens']);
    expect(wrapper.find('.lesson-step-count').text()).toBe('Step 3 of 7');
  });

  it('shows the paragraph above the apply steps on the apply step', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(5);

    expect(wrapper.find('.lesson-apply p').text()).toBe('Two steps follow.');
  });

  it('shows the closing paragraph on the close step', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(6);

    expect(wrapper.find('.lesson-close p').text()).toBe('An agent picks from what it sees.');
  });

  // QUIZ-677.
  it('links every step to the lessons of its area', async () => {
    mockFetchJson(LESSON);

    const wrapper = await mountLesson(3);

    expect(wrapper.find('.lesson-list-link').attributes('href')).toBe('?lessons=agentic_coding');
  });

  // QUIZ-892. The track the app opens on is AI-Assisted Developer.
  it('links a lesson that is not found to the track the app opens on', async () => {
    mockFetchStatus(404);

    const wrapper = await mountLesson();

    expect(wrapper.find('.lesson-not-found-track').attributes('href')).toBe('?track=ai-assisted-developer');
  });

  it('says what to do when the lesson does not load', async () => {
    mockFetchRejected();

    const wrapper = await mountLesson();

    expect(wrapper.find('.error-banner span').text()).toBe('The lesson did not load. Check your connection, then try again.');
    expect(wrapper.find('.error-dismiss').text()).toBe('Try again');
  });

  // QUIZ-705.
  it('names the step and the lesson in the tab, and follows a step change', async () => {
    mockFetchJson(GAME_LESSON);
    const wrapper = await mountLesson(2);

    await wrapper.find('.lesson-step-next').trigger('click', { button: 0 });

    expect(document.title).toBe('Step 3 of 8 · How an agent chooses a tool · Developer Quizzes');
  });

  // QUIZ-709.
  it('shows placeholder bars, with a status for a screen reader, while the lesson loads', async () => {
    mockFetchHolding([LESSON], 0);

    const wrapper = await mountLesson();

    expect(wrapper.find('.lesson-loading').attributes('role')).toBe('status');
    expect(wrapper.find('.lesson-loading').text()).toBe('Loading the lesson…');
  });

  it('shows a not-found notice and no lesson content on a 404', async () => {
    mockFetchStatus(404);

    const wrapper = await mountLesson();

    expect(wrapper.text()).toContain('Lesson not found');
    expect(wrapper.text()).not.toContain('An agent reads every tool');
  });
});

// QUIZ-726. One page for each finding, in the order the lesson sets.
describe('LessonPage findings', () => {
  const FINDINGS_LESSON = {
    ...LESSON,
    myth: { claimId: 'agentic_coding-31', heading: 'The Myth of the Everything Agent', text: 'A myth.' },
    findings: [finding('First', 'The first finding.'), { ...finding('Second', 'The second finding.'), withMyth: true }],
    order: ['idea', 'findings', 'show', 'apply', 'close', 'sources'],
  };

  it('shows a finding page with its paragraph, one check and one badge', async () => {
    mockFetchJson(FINDINGS_LESSON);

    const wrapper = await mountLesson(2);

    expect(wrapper.findAll('h1').map(heading => heading.text())).toEqual(['First']);
    expect(wrapper.find('.lesson-step-count').text()).toBe('Step 2 of 7');
    expect(wrapper.find('.finding-text').text()).toBe('The first finding.');
    expect(wrapper.findAll('.truth-statement').map(statement => statement.text())).toEqual(['“First?”']);
    expect(wrapper.findAll('.badge-label').map(label => label.text())).toEqual(['First badge']);
    expect(wrapper.findAll('.finding-myth')).toHaveLength(0);
  });

  // QUIZ-730.
  it('shows an aside after the paragraph and before the check', async () => {
    const findings = [{ ...FINDINGS_LESSON.findings[0], aside: { heading: 'A Tangent', text: 'Off the main line.' } }, FINDINGS_LESSON.findings[1]];
    mockFetchJson({ ...FINDINGS_LESSON, findings });

    const wrapper = await mountLesson(2);

    expect(wrapper.findAll('.lesson-finding > *').map(part => part.classes()[0])).toEqual(['finding-text', 'finding-aside', 'truth-check', 'evidence-badges']);
    expect(wrapper.findAll('.finding-aside h2, .finding-aside p').map(part => part.text())).toEqual(['A Tangent', 'Off the main line.']);
  });

  it('shows the myth on the finding that carries it, and no myth page', async () => {
    mockFetchJson(FINDINGS_LESSON);

    const wrapper = await mountLesson(3);

    expect(wrapper.findAll('.finding-myth h2, .finding-myth p').map(part => part.text())).toEqual(['The Myth of the Everything Agent', 'A myth.']);
    expect(wrapper.findAll('.lesson-myth')).toHaveLength(0);
  });

  it('keeps the page Next secondary until the reader judges the statement', async () => {
    mockFetchJson(FINDINGS_LESSON);
    const wrapper = await mountLesson(2);
    expect(wrapper.find('.lesson-step-next').classes()).toContain('app-button--secondary');

    await wrapper.find('.truth-choice').trigger('click');

    expect(wrapper.find('.truth-result').text()).toBe('Right. The statement is true.');
    expect(wrapper.find('.lesson-step-next').classes()).toContain('app-button--primary');
  });

  // QUIZ-728. The gap guesser comes before the findings, and its round names the claim of the first finding.
  const GUESS_LESSON = {
    ...FINDINGS_LESSON,
    gapGuesser: { heading: 'Gap Guesser', rounds: [{ question: 'Q', min: 0, max: 100, low: 76, high: 76, unit: ' points', claimId: 'agentic_coding-26', reveal: 'Up to 76 points.' }] },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'apply', 'close', 'sources'],
  };

  it('shows the guess of the reader beside the figure on the finding page of its claim', async () => {
    mockFetchJson(GUESS_LESSON);
    const wrapper = await mountLesson(2);
    await guessOnStepTwo(wrapper, 20);

    await wrapper.find('.lesson-step-next').trigger('click', { button: 0 });

    expect(wrapper.find('.finding-guess').text()).toBe('You guessed 20 points. Up to 76 points.');
  });

  it('shows the new guess after the reader goes back and guesses again', async () => {
    mockFetchJson(GUESS_LESSON);
    const wrapper = await mountLesson(2);
    await guessOnStepTwo(wrapper, 20);
    await wrapper.find('.gap-next').trigger('click');
    await flushPromises();

    await wrapper.find('.gap-again').trigger('click');
    await flushPromises();
    await guessOnStepTwo(wrapper, 70);
    await wrapper.find('.lesson-step-next').trigger('click', { button: 0 });

    expect(wrapper.find('.finding-guess').text()).toBe('You guessed 70 points. Up to 76 points.');
  });

  // QUIZ-729. The second row names a claim that no finding states, so it has no badge.
  it('puts the badge of each finding on the table row of its claim', async () => {
    const show = { ...LESSON.show, graphic: { kind: 'table', columns: ['a'], rows: [['b'], ['c']], claimIds: ['agentic_coding-26', 'agentic_coding-31'] } };
    mockFetchJson({ ...FINDINGS_LESSON, show });

    const wrapper = await mountLesson(4);

    expect(wrapper.findAll('.lesson-show .table-badge span').map(part => part.text())).toEqual(['strong', 'First badge']);
  });

  it('shows the figure alone on a finding page opened with no guess', async () => {
    mockFetchJson(GUESS_LESSON);

    const wrapper = await mountLesson(3);

    expect(wrapper.find('.finding-guess').text()).toBe('Up to 76 points.');
  });
});

// QUIZ-727. A lesson with a ship-it hook and no apply page.
describe('LessonPage ship-it hook', () => {
  const HOOK_LESSON = {
    ...LESSON,
    apply: undefined,
    applyIntro: undefined,
    order: ['idea', 'show', 'findings', 'shipIt', 'close', 'sources'],
    shipIt: { heading: 'Ship It', scenario: 'The prompt changed.', options: [{ text: 'Run it.', feedback: 'F' }], hook: true },
  };

  it('poses the ship-it scenario on the idea page, with no options', async () => {
    mockFetchJson(HOOK_LESSON);

    const wrapper = await mountLesson(1);

    expect(wrapper.find('.lesson-idea .ship-it-scenario').text()).toBe('The prompt changed.');
    expect(wrapper.findAll('.lesson-idea .ship-it-option')).toHaveLength(0);
  });

  it('shows no apply page', async () => {
    mockFetchJson(HOOK_LESSON);

    const wrapper = await mountLesson(5);

    expect(wrapper.findAll('h2').map(heading => heading.text())).toEqual(['Ship It']);
    expect(wrapper.find('.lesson-step-count').text()).toBe('Step 5 of 7');
  });
});
