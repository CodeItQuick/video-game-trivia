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
    it('displayCategory() returns easy label at start (starts at easy)', () => {
        const q = makeQuestioner();
        expect(q.displayCategory()).toBe('Easy Label');
    });

    it('getAnswerCount() returns 4 at easy difficulty (starting difficulty)', () => {
        const q = makeQuestioner();
        expect(q.getAnswerCount()).toBe(4);
    });

    it('onAnswerResult(2, 0) increases difficulty from easy to medium and signals resetCorrect', () => {
        const q = makeQuestioner();
        const result = q.onAnswerResult(2, 0);
        expect(result.resetCorrect).toBe(true);
        expect(result.resetWrong).toBe(false);
        expect(q.displayCategory()).toBe('Medium Label');
    });

    it('onAnswerResult(0, 3) stays at easy, the lowest difficulty, and signals resetWrong', () => {
        const q = makeQuestioner();
        const result = q.onAnswerResult(0, 3);
        expect(result.resetCorrect).toBe(false);
        expect(result.resetWrong).toBe(true);
        expect(q.displayCategory()).toBe('Easy Label');
    });

    it('getAnswerCount() returns 6 after climbing to hard difficulty', () => {
        const q = makeQuestioner();
        // easy → medium → hard (two climbs of 2 correct each)
        q.onAnswerResult(2, 0);
        q.onAnswerResult(2, 0);
        expect(q.getAnswerCount()).toBe(6);
        expect(q.displayCategory()).toBe('Hard Label');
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
