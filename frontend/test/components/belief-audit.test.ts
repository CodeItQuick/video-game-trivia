import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import BeliefAudit from '../../src/components/BeliefAudit.vue';
import type { BeliefEntry } from '../../src/quizzes/statistics-types';

// QUIZ-082. The panel names the belief, what was measured instead, and where
// that was measured.

const entry = (over: Partial<BeliefEntry> = {}): BeliefEntry => ({
  question: 'What does awareness training change?',
  folklore: 'Training changes what employees do',
  measuredInstead: 'Training changes what employees know',
  sources: [{ n: 1, title: 'A measured study', url: 'https://example.test', authors: 'A. Author', year: 2020 }],
  ...over,
});

const mountAudit = (entries: BeliefEntry[]) => mount(BeliefAudit, { props: { entries } });

describe('BeliefAudit', () => {
  it('names the belief the research does not support', () => {
    const wrapper = mountAudit([entry()]);
    const text = wrapper.text();

    expect(text).toContain('Training changes what employees do');
  });

  it('names what was measured instead', () => {
    const wrapper = mountAudit([entry()]);
    const text = wrapper.text();

    expect(text).toContain('Training changes what employees know');
  });

  it('links the sources behind the measured claim', () => {
    const wrapper = mountAudit([entry()]);
    const link = wrapper.find('a');

    expect(link.attributes('href')).toBe('https://example.test');
    expect(link.text()).toBe('A measured study');
  });

  it('says a clean run is clean, rather than showing an empty panel', () => {
    const wrapper = mountAudit([]);
    const clean = wrapper.find('#belief-audit-clean');
    const panelText = wrapper.find('#belief-audit').text();

    expect(clean.exists()).toBe(true);
    expect(panelText).toContain('None of the answers you got wrong');
  });

  it('shows a folklore claim the ledger has no measured claim for', () => {
    const wrapper = mountAudit([entry({ measuredInstead: '', sources: [] })]);

    expect(wrapper.text()).not.toContain('What was measured');
    expect(wrapper.findAll('a')).toHaveLength(0);
  });

  it('lists one block per audited answer', () => {
    const wrapper = mountAudit([entry(), entry({ question: 'Another question' })]);

    expect(wrapper.text()).toContain('Another question');
  });
});
