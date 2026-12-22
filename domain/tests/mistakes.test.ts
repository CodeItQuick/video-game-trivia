import { describe, expect, it } from 'vitest';
import { mistakesOf, questionToAsk } from '../src/mistakes';
import { answer } from './support/answers';

const WRONG = answer({ answeredAt: '2026-01-01T00:00:00.000Z' });
const right = (answeredAt: string, fields = {}) => answer({ isCorrect: true, source: 'practice', answeredAt, ...fields });
const CORRECTED_AT_ONCE = right('2026-01-01T00:01:00.000Z');
// The practice answer came before the 10 minutes were over, so the item is due at 00:10.
const RETAINED = right('2026-01-02T00:00:00.000Z', { source: 'review' });

const statusOf = (...events: ReturnType<typeof answer>[]) => mistakesOf(events)[0]?.status;

describe('mistakesOf', () => {
    it('lists nothing for a question that was only answered right', () => {
        const mistakes = mistakesOf([right('2026-01-01T00:00:00.000Z', { source: 'quiz' })]);
        expect(mistakes).toEqual([]);
    });

    it('calls a wrong answer unresolved', () => {
        const status = statusOf(WRONG);
        expect(status).toBe('unresolved');
    });

    it('calls it corrected after a correct answer', () => {
        const status = statusOf(WRONG, CORRECTED_AT_ONCE);
        expect(status).toBe('corrected');
    });

    it('calls it retained after a correct answer in a due review', () => {
        const status = statusOf(WRONG, CORRECTED_AT_ONCE, RETAINED);
        expect(status).toBe('retained');
    });

    it('keeps it corrected when the review came before it was due', () => {
        const early = right('2026-01-01T00:09:59.000Z', { source: 'review' });
        const status = statusOf(WRONG, CORRECTED_AT_ONCE, early);
        expect(status).toBe('corrected');
    });

    it('reopens a corrected mistake after a wrong answer', () => {
        const status = statusOf(WRONG, CORRECTED_AT_ONCE, answer({ answeredAt: '2026-01-03T00:00:00.000Z' }));
        expect(status).toBe('reopened');
    });

    it('reopens a retained mistake after a wrong answer', () => {
        const status = statusOf(WRONG, CORRECTED_AT_ONCE, RETAINED, answer({ answeredAt: '2026-01-09T00:00:00.000Z' }));
        expect(status).toBe('reopened');
    });

    it('dates each change of status', () => {
        const [mistake] = mistakesOf([WRONG, CORRECTED_AT_ONCE, RETAINED]);
        expect(mistake!.changes.map(change => [change.status, change.at])).toEqual([
            ['unresolved', '2026-01-01T00:00:00.000Z'],
            ['corrected', '2026-01-01T00:01:00.000Z'],
            ['retained', '2026-01-02T00:00:00.000Z'],
        ]);
    });

    it('counts the wrong answers and keeps the last one', () => {
        const last = answer({ answeredAt: '2026-01-05T00:00:00.000Z', chosenAnswer: 'A firewall' });
        const [mistake] = mistakesOf([WRONG, last]);
        expect([mistake!.wrongCount, mistake!.lastWrong.chosenAnswer]).toEqual([2, 'A firewall']);
    });

    it('stays unresolved after a second wrong answer, with no new change', () => {
        const [mistake] = mistakesOf([WRONG, answer({ answeredAt: '2026-01-05T00:00:00.000Z' })]);
        expect(mistake!.changes.map(change => change.status)).toEqual(['unresolved']);
    });

    it('leaves the practice queue again after a reopened mistake is right', () => {
        const wrongAgain = answer({ answeredAt: '2026-01-03T00:00:00.000Z' });
        const status = statusOf(WRONG, CORRECTED_AT_ONCE, wrongAgain, right('2026-01-04T00:00:00.000Z'));
        expect(status).toBe('corrected');
    });

    it('is corrected by another question on the claim in practice, and names it', () => {
        const other = right('2026-01-01T00:01:00.000Z', { questionKey: 'question-b', questionText: 'Which query is safe?' });
        const [mistake] = mistakesOf([WRONG, other]);
        expect([mistake!.status, mistake!.correctedBy]).toEqual(['corrected', 'Which query is safe?']);
    });

    it('names no other question when the question itself corrected it', () => {
        const [mistake] = mistakesOf([WRONG, CORRECTED_AT_ONCE]);
        expect(mistake!.correctedBy).toBeUndefined();
    });

    it('is not corrected by another question on the claim in a quiz', () => {
        const status = statusOf(WRONG, right('2026-01-01T00:01:00.000Z', { questionKey: 'question-b', source: 'quiz' }));
        expect(status).toBe('unresolved');
    });

    it('is not corrected by a question on another claim', () => {
        const status = statusOf(WRONG, right('2026-01-01T00:01:00.000Z', { questionKey: 'question-b', claimId: 'SEC-02' }));
        expect(status).toBe('unresolved');
    });

    it('is reopened by a wrong answer to another question on the claim, and counts it there', () => {
        const other = answer({ questionKey: 'question-b', source: 'review', answeredAt: '2026-01-02T00:00:00.000Z' });
        const mistakes = mistakesOf([WRONG, CORRECTED_AT_ONCE, other]);
        expect(mistakes.map(mistake => [mistake.questionKey, mistake.status, mistake.wrongCount])).toEqual([
            ['question-a', 'reopened', 1],
            ['question-b', 'unresolved', 1],
        ]);
    });
});

describe('questionToAsk', () => {
    const [A, B, C] = [{ key: 'a' }, { key: 'b' }, { key: 'c' }];

    it('prefers a question that the player never saw', () => {
        const chosen = questionToAsk([A, B, C], 'a', new Map([['a', 30], ['b', 10]]));
        expect(chosen).toEqual({ key: 'c' });
    });

    it('takes the one seen longest ago when every question was seen', () => {
        const chosen = questionToAsk([A, B, C], 'a', new Map([['a', 5], ['b', 20], ['c', 10]]));
        expect(chosen).toEqual({ key: 'c' });
    });

    it('asks the last question again when the claim has no other', () => {
        const chosen = questionToAsk([A], 'a', new Map([['a', 5]]));
        expect(chosen).toEqual({ key: 'a' });
    });

    it('answers nothing when no question is left', () => {
        const chosen = questionToAsk([], 'a', new Map());
        expect(chosen).toBeUndefined();
    });
});
