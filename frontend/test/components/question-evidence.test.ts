import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import QuestionEvidence from '../../src/components/QuestionEvidence.vue';
import type { PracticeCitation, QuestionReviewData } from '../../src/components/question-review-types';

const citation = (claimId: string): PracticeCitation => ({
  area: 'agentic_coding',
  claimId,
  claim: `Claim ${claimId}`,
  grade: 'strong',
  role: 'key',
  sources: [],
});

const reviewOf = (...claimIds: string[]): QuestionReviewData => {
  const citations = claimIds.map(claimId => citation(claimId));
  return {
    questionText: 'Which one?',
    answers: ['a', 'b'],
    userAnswerIndex: 0,
    correctAnswerIndex: 1,
    citations,
  };
};

const mountEvidence = (evidence: InstanceType<typeof QuestionEvidence>['$props']) =>
  mount(QuestionEvidence, { props: evidence });

const linksOf = (wrapper: ReturnType<typeof mount>) => {
  const links = wrapper.findAll('a[href^="?lesson="]');
  const hrefs = links.map((link) => {
    const href = link.attributes('href');
    return href;
  });
  return hrefs;
};

describe('QuestionEvidence lessons', () => {
  it('shows two links for a claim in two lessons', () => {
    const lessonIndex = { 'x-1': [{ id: 'one', title: 'One' }, { id: 'two', title: 'Two' }] };

    const review = reviewOf('x-1');
    const wrapper = mountEvidence({ review, lessonIndex });

    const links = linksOf(wrapper);
    expect(links).toEqual(['?lesson=one', '?lesson=two']);
  });

  it('shows one link for two claims of one lesson', () => {
    const lesson = { id: 'one', title: 'One' };
    const lessonIndex = { 'x-1': [lesson], 'x-2': [lesson] };

    const review = reviewOf('x-1', 'x-2');
    const wrapper = mountEvidence({ review, lessonIndex });

    const links = linksOf(wrapper);
    expect(links).toEqual(['?lesson=one']);
  });

  it('opens a lesson in a new tab without an opener', () => {
    const lessonIndex = { 'x-1': [{ id: 'one', title: 'One' }] };

    const review = reviewOf('x-1');
    const wrapper = mountEvidence({ review, lessonIndex });
    const link = wrapper.find('a[href="?lesson=one"]');
    const opening = { target: link.attributes('target'), rel: link.attributes('rel') };

    expect(opening).toEqual({ target: '_blank', rel: 'noopener' });
  });

  it('shows no Learn more heading for a claim in no lesson', () => {
    const lessonIndex = { 'x-1': [] };

    const review = reviewOf('x-9');
    const wrapper = mountEvidence({ review, lessonIndex });

    const evidenceText = wrapper.text();
    expect(evidenceText).not.toContain('Learn more');
  });

  it('shows no Learn more heading without a lessonIndex prop', () => {
    const review = reviewOf('x-1');
    const wrapper = mountEvidence({ review });

    const evidenceText = wrapper.text();
    expect(evidenceText).not.toContain('Learn more');
  });
});
