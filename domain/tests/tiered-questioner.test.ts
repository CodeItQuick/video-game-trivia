import { describe, it, expect } from 'vitest';
import { TieredQuestioner, RawQuestion } from '../src/tiered-questioner.js';

const makeStubs = (n: number, mmr: number = 100): RawQuestion[] =>
    Array.from({ length: n }, (_, i) => ({
        question: `Question ${i}?`,
        a: 'wrong1', b: 'wrong2', c: 'correct', d: 'partial',
        e: 'wrong3', f: 'wrong4',
        mmr,
        tags: ['test']
    }));

const labels = {
    easy:    'Easy Label',
    medium:  'Medium Label',
    hard:    'Hard Label',
    extreme: 'Extreme Label'
};

function makeQuestioner() {
    return new TieredQuestioner(
        makeStubs(20, 100),
        makeStubs(20, 200),
        makeStubs(20, 300),
        makeStubs(20, 400),
        labels
    );
}

describe('TieredQuestioner', () => {
    it('displayCategory() returns hard label at start (starts at hard)', () => {
        const q = makeQuestioner();
        expect(q.displayCategory()).toBe('Hard Label');
    });

    it('getAnswerCount() returns 6 at hard difficulty (starting difficulty)', () => {
        const q = makeQuestioner();
        expect(q.getAnswerCount()).toBe(6);
    });

    it('onAnswerResult(2, 0) increases difficulty from hard to extreme and signals resetCorrect', () => {
        const q = makeQuestioner();
        const result = q.onAnswerResult(2, 0);
        expect(result.resetCorrect).toBe(true);
        expect(result.resetWrong).toBe(false);
        expect(q.displayCategory()).toBe('Extreme Label');
    });

    it('onAnswerResult(0, 3) decreases difficulty from hard to medium and signals resetWrong', () => {
        const q = makeQuestioner();
        const result = q.onAnswerResult(0, 3);
        expect(result.resetCorrect).toBe(false);
        expect(result.resetWrong).toBe(true);
        expect(q.displayCategory()).toBe('Medium Label');
    });

    it('getAnswerCount() returns 4 after dropping to easy difficulty', () => {
        const q = makeQuestioner();
        // hard → medium → easy (two drops of 3 wrong each)
        q.onAnswerResult(0, 3);
        q.onAnswerResult(0, 3);
        expect(q.getAnswerCount()).toBe(4);
        expect(q.displayCategory()).toBe('Easy Label');
    });

    it('totalQuestionsNeeded is 10', () => {
        const q = makeQuestioner();
        expect(q.totalQuestionsNeeded).toBe(10);
    });

    it('getPersonalityType() returns null', () => {
        const q = makeQuestioner();
        expect(q.getPersonalityType()).toBeNull();
    });

    it('getPersonalityScores() returns null', () => {
        const q = makeQuestioner();
        expect(q.getPersonalityScores()).toBeNull();
    });

    it('displayQuestionAndAnswers() returns 7-element array', () => {
        const q = makeQuestioner();
        const result = q.displayQuestionAndAnswers();
        expect(result.length).toBe(7);
        expect(result[0]).toBeTruthy();
    });

    it('answer() returns isCorrect true when correct answer position is chosen', () => {
        const q = makeQuestioner();
        q.displayQuestionAndAnswers();
        const ordering = q.getCurrentAnswerOrdering();
        const correctIdx = ordering.indexOf(2);
        expect(q.answer(correctIdx).isCorrect).toBe(true);
    });

    it('answer() returns partialCredit 0.5 when partial answer position is chosen', () => {
        const q = makeQuestioner();
        q.displayQuestionAndAnswers();
        const ordering = q.getCurrentAnswerOrdering();
        const partialIdx = ordering.indexOf(3);
        expect(q.answer(partialIdx).partialCredit).toBe(0.5);
    });
});
