import { describe, it, expect } from 'vitest';
import { beliefAudit, AuditedAnswer } from '../src/belief-audit.js';
import type { PracticeCitation } from '../src/generated/practice-citations.js';

// QUIZ-082. The audit reads the grades the ledgers already carry, so a claim
// is built here the way the generator writes one.

const citationWith = (over: Partial<PracticeCitation>): PracticeCitation => ({
    area: 'security',
    claimId: 'security-1',
    claim: 'A claim',
    grade: 'strong',
    role: 'key',
    sources: [],
    boundary: '',
    ...over,
});

const folklore = citationWith({ claim: 'Training changes behaviour', grade: 'folklore', role: 'distractor' });
const measured = citationWith({
    claim: 'Training changes what people know, not what they do',
    sources: [{ n: 1, title: 'A study', url: 'https://example.test', authors: 'A. Author', year: 2020 }],
});

const answer = (over: Partial<AuditedAnswer> = {}): AuditedAnswer =>
    ({ question: 'A question', correct: false, citations: [folklore, measured], ...over });

describe('beliefAudit', () => {
    it('lists a wrong answer whose question carries a folklore claim', () => {
        const answers = [answer()];
        const audited = beliefAudit(answers);

        expect(audited).toEqual([{
            question: 'A question',
            folklore: folklore.claim,
            measuredInstead: measured.claim,
            sources: measured.sources,
        }]);
    });

    it('leaves a right answer alone, because the player already picked the measured claim', () => {
        const answers = [answer({ correct: true })];
        const audited = beliefAudit(answers);

        expect(audited).toEqual([]);
    });

    it('leaves a wrong answer alone when no claim on it is folklore', () => {
        const answers = [answer({ citations: [measured] })];
        const audited = beliefAudit(answers);

        expect(audited).toEqual([]);
    });

    it('leaves a wrong answer alone when the question was never researched', () => {
        const answers = [answer({ citations: [] })];
        const audited = beliefAudit(answers);

        expect(audited).toEqual([]);
    });

    it('reports the folklore claim even when the ledger cites no measured claim beside it', () => {
        const answers = [answer({ citations: [folklore] })];
        const audited = beliefAudit(answers);

        expect(audited[0]!.measuredInstead).toBe('');
        expect(audited[0]!.sources).toEqual([]);
    });

    it('lists one entry per wrong answer, in the order they were answered', () => {
        const answers = [
            answer({ question: 'First' }),
            answer({ question: 'Second', correct: true }),
            answer({ question: 'Third' }),
        ];
        const audited = beliefAudit(answers);

        const questions = audited.map(entry => entry.question);

        expect(questions).toEqual(['First', 'Third']);
    });
});
