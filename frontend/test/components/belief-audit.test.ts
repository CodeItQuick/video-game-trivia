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
    const entries = [entry()];
    const wrapper = mountAudit(entries);
    const text = wrapper.text();

    expect(text).toContain('Training changes what employees do');
  });

  it('names what was measured instead', () => {
    const entries = [entry()];
    const wrapper = mountAudit(entries);
    const text = wrapper.text();

    expect(text).toContain('Training changes what employees know');
  });

  it('links the sources behind the measured claim', () => {
    const entries = [entry()];
    const wrapper = mountAudit(entries);
    const link = wrapper.find('a');

    const href = link.attributes('href');
    const linkText = link.text();

    expect(href).toBe('https://example.test');
    expect(linkText).toBe('A measured study');
  });

  it('says a clean run is clean, rather than showing an empty panel', () => {
    const wrapper = mountAudit([]);
    const clean = wrapper.find('#belief-audit-clean');
    const panel = wrapper.find('#belief-audit');
    const panelText = panel.text();
    const cleanShown = clean.exists();

    expect(cleanShown).toBe(true);
    expect(panelText).toContain('None of the answers you got wrong');
  });

  it('shows a folklore claim the ledger has no measured claim for', () => {
    const entries = [entry({ measuredInstead: '', sources: [] })];
    const wrapper = mountAudit(entries);
    const text = wrapper.text();
    const links = wrapper.findAll('a');

    expect(text).not.toContain('What was measured');
    expect(links).toHaveLength(0);
  });

  it('lists one block per audited answer', () => {
    const entries = [entry(), entry({ question: 'Another question' })];
    const wrapper = mountAudit(entries);
    const text = wrapper.text();

    expect(text).toContain('Another question');
  });
});
