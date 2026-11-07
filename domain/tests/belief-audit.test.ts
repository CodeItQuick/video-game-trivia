import { describe, it, expect } from 'vitest';
import { beliefAudit, AuditedAnswer } from '../src/belief-audit.js';
import type { PracticeCitation } from '../src/generated/practice-citations.js';

// QUIZ-082. The audit reads the grades the ledgers already carry, so a claim
// is built here the way the generator writes one.

const citation = (over: Partial<PracticeCitation>): PracticeCitation => ({
    area: 'security',
    claimId: 'security-1',
    claim: 'A claim',
    grade: 'strong',
    role: 'key',
    sources: [],
    boundary: '',
    ...over,
});

const folklore = citation({ claim: 'Training changes behaviour', grade: 'folklore', role: 'distractor' });
const measured = citation({
    claim: 'Training changes what people know, not what they do',
    sources: [{ n: 1, title: 'A study', url: 'https://example.test', authors: 'A. Author', year: 2020 }],
});

const answer = (over: Partial<AuditedAnswer> = {}): AuditedAnswer =>
    ({ question: 'A question', correct: false, citations: [folklore, measured], ...over });

describe('beliefAudit', () => {
    it('lists a wrong answer whose question carries a folklore claim', () => {
        expect(beliefAudit([answer()])).toEqual([{
            question: 'A question',
            folklore: folklore.claim,
            measuredInstead: measured.claim,
            sources: measured.sources,
        }]);
    });

    it('leaves a right answer alone, because the player already picked the measured claim', () => {
        expect(beliefAudit([answer({ correct: true })])).toEqual([]);
    });

    it('leaves a wrong answer alone when no claim on it is folklore', () => {
        expect(beliefAudit([answer({ citations: [measured] })])).toEqual([]);
    });

    it('leaves a wrong answer alone when the question was never researched', () => {
        expect(beliefAudit([answer({ citations: [] })])).toEqual([]);
    });

    it('reports the folklore claim even when the ledger cites no measured claim beside it', () => {
        const audited = beliefAudit([answer({ citations: [folklore] })]);

        expect(audited[0]!.measuredInstead).toBe('');
        expect(audited[0]!.sources).toEqual([]);
    });

    it('lists one entry per wrong answer, in the order they were answered', () => {
        const audited = beliefAudit([
            answer({ question: 'First' }),
            answer({ question: 'Second', correct: true }),
            answer({ question: 'Third' }),
        ]);

        expect(audited.map(entry => entry.question)).toEqual(['First', 'Third']);
    });
});
