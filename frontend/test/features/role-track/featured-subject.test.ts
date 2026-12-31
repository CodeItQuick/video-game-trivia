import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import FeaturedSubject from '../../../src/features/role-track/FeaturedSubject.vue';
import type { TrackBranch } from '../../../src/features/role-track/track-branch';
import { unbuiltBranchStanding } from '../../fixtures/api.json';
import absentValues from '../../../src/absent.json';
import { hrefAt, textAt, textsAt } from '../../support/lesson-wrapper';
import { attemptAt, summaryOf } from '../../support/quiz-attempts';

const { absent } = absentValues;

/**
QUIZ-1396. The open subject of the track page. The page chooses the subject, and
this panel says everything about it.
*/
const PROMPTING: TrackBranch = {
  id: 'prompting',
  label: 'Prompting',
  questionerType: 'prompting',
  dependsOn: [],
  built: true,
  lessonCount: 35,
  lessonsCompleted: 8,
  topics: [
    { title: 'Chain of Thought', lessonCount: 7, lessonsCompleted: 7, passed: true, taken: true, quiz: summaryOf([attemptAt(7)]) },
    { title: 'Personas & Tone', lessonCount: 28, lessonsCompleted: 1 },
  ],
  nextLesson: { id: 'rules', title: 'How many rules a prompt holds', topic: 'Personas & Tone' },
  rating: absent,
  progress: { progress: 0, complete: false },
};
const UNREAD: TrackBranch = { ...PROMPTING, lessonsCompleted: 0 };
const ALL_READ: TrackBranch = { ...PROMPTING, lessonsCompleted: 35, nextLesson: absent };
const UNBUILT: TrackBranch = { ...PROMPTING, topics: [], nextLesson: absent, ...unbuiltBranchStanding };

const mountPanel = (branch: TrackBranch, properties: { parents?: string[]; starting?: string; isNextStep?: boolean } = {}) =>
  mount(FeaturedSubject, { props: { branch, trackId: 'ai-assisted-developer', isNextStep: false, parents: [], ...properties } });

describe('FeaturedSubject', () => {
  it.each([
    ['continues a subject with 8 of 35 lessons read', PROMPTING, 'Continue'],
    ['starts a subject with none read', UNREAD, 'Start'],
    ['offers the quiz of a subject with every lesson read', ALL_READ, 'Take the whole-branch quiz'],
  ])('%s, with one filled button', (_name, branch, expected) => {
    const wrapper = mountPanel(branch);

    const filled = textsAt(wrapper, '.app-button--primary');
    expect(filled).toEqual([expected]);
  });

  it('opens the next lesson, and names it beside the button', () => {
    const wrapper = mountPanel(PROMPTING);

    const href = hrefAt(wrapper, '.featured__go');
    const nextLesson = textAt(wrapper, '.featured__next-lesson');
    expect(href).toBe('?lesson=rules&track=ai-assisted-developer');
    expect(nextLesson).toBe('Next: How many rules a prompt holds');
  });

  it('offers no button on a subject with no lesson and no quiz', () => {
    const wrapper = mountPanel(UNBUILT);

    const buttons = wrapper.findAll('.app-button');
    expect(buttons).toHaveLength(0);
  });

  it('keeps the button of a locked subject, and says that it is for subscribers', () => {
    const wrapper = mountPanel({ ...PROMPTING, locked: true });

    const locked = textAt(wrapper, '.featured__locked');
    const filled = textsAt(wrapper, '.app-button--primary');
    expect(locked).toBe('Subscribers only');
    expect(filled).toEqual(['Continue']);
  });

  it('asks the page to start the whole-branch quiz', async () => {
    const wrapper = mountPanel(ALL_READ);
    await wrapper.get('.featured__go').trigger('click');

    const started = wrapper.emitted('startQuiz');
    expect(started).toHaveLength(1);
  });

  it('says that its quiz is starting, and takes no second click', () => {
    const wrapper = mountPanel(ALL_READ, { starting: 'prompting' });

    const button = wrapper.get('.featured__go');
    const state = [button.text(), button.attributes('disabled')];
    expect(state).toEqual(['Starting…', '']);
  });

  it('says in words that the subject is the next step', () => {
    const wrapper = mountPanel(PROMPTING, { isNextStep: true });

    const status = textAt(wrapper, '.featured__status');
    expect(status).toBe('Next step · 8 of 35 lessons');
  });

  it('gives each topic a short note', () => {
    const wrapper = mountPanel(PROMPTING);

    const notes = textsAt(wrapper, '.featured__topic-note');
    expect(notes).toEqual(['Quiz 7 of 10', '1 of 28']);
  });
});
