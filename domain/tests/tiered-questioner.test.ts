import { describe, it, expect } from 'vitest';
import { TieredQuestioner, RawQuestion } from '../src/tiered-questioner.js';
import { indicesOtherThan } from './support/games.js';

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

    it('getAnswerCount() still returns 4 after climbing to hard difficulty', () => {
        const q = makeQuestioner();
        // easy → medium → hard (two climbs of 2 correct each)
        q.onAnswerResult(2, 0);
        q.onAnswerResult(2, 0);
        expect(q.getAnswerCount()).toBe(4);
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

    it('displayQuestionAndAnswers() returns 7-element array with four answers and two empty slots', () => {
        const q = makeQuestioner();
        const result = q.displayQuestionAndAnswers();
        expect(result.length).toBe(7);
        expect(result[0]).toBeTruthy();
        expect(result[5]).toBe('');
        expect(result[6]).toBe('');
    });

    it('displayQuestionAndAnswers() offers a, b, c and e, never d or f', () => {
        const q = makeQuestioner();

        // Twenty draws, because the four are shuffled: one draw could pass by
        // luck. Asserting the whole set at once names the draw that differed.
        const draws = Array.from({ length: 20 }, () => q.displayQuestionAndAnswers().slice(1, 5).sort());

        expect(draws).toEqual(draws.map(() => ['correct', 'wrong1', 'wrong2', 'wrong3']));
    });

    it('answer() returns isCorrect true when correct answer position is chosen', () => {
        const q = makeQuestioner();
        q.displayQuestionAndAnswers();
        const ordering = q.getCurrentAnswerOrdering();
        const correctIdx = ordering.indexOf(2);
        expect(q.answer(correctIdx).isCorrect).toBe(true);
    });

    it('getCurrentQuestion() carries the explanation when the bank supplies one', () => {
        const q = new TieredQuestioner(
            [{ question: 'Q?', a: 'w1', b: 'w2', c: 'right', e: 'w3', explanation: 'Because.' }],
            makeStubs(1), makeStubs(1), makeStubs(1), labels
        );
        q.displayQuestionAndAnswers();
        expect(q.getCurrentQuestion()?.explanation()).toBe('Because.');
    });

    it('getCurrentQuestion() reports an empty explanation when the bank omits one', () => {
        const q = makeQuestioner();
        q.displayQuestionAndAnswers();
        expect(q.getCurrentQuestion()?.explanation()).toBe('');
    });

    it('getCurrentQuestion() attaches researched citations by matching the question stem', () => {
        // Verbatim stem from senior_tester.ts#2, which the software_testing
        // ledger keys to claim -17. If the stem is reworded, the generator
        // fails the build before this test can go stale.
        const stem = 'What is the strongest case for changing it?';
        const q = new TieredQuestioner(
            [{ question: stem, a: 'w1', b: 'w2', c: 'right', e: 'w3' }],
            makeStubs(1), makeStubs(1), makeStubs(1), labels
        );
        q.displayQuestionAndAnswers();

        const citations = q.getCurrentQuestion()?.citations() ?? [];
        const key = citations.find(citation => citation.role === 'key');
        expect(key?.claimId).toBe('software_testing-17');
        expect(key?.grade).toBe('strong');
        expect(key?.sources.length).toBeGreaterThan(0);
    });

    it('getCurrentQuestion() reports no citations for a question outside any ledger', () => {
        const q = makeQuestioner();
        q.displayQuestionAndAnswers();
        expect(q.getCurrentQuestion()?.citations()).toEqual([]);
    });

    it('answer() gives no partial credit - every answer but c scores zero', () => {
        const q = makeQuestioner();
        q.displayQuestionAndAnswers();
        const ordering = q.getCurrentAnswerOrdering();
        const correctIdx = ordering.indexOf(2);
        const wrongGuesses = indicesOtherThan(correctIdx, 4);

        const scored = wrongGuesses.map(guess => ({ guess, ...q.answer(guess) }));

        expect(scored).toEqual(
            wrongGuesses.map(guess => ({ guess, isCorrect: false, partialCredit: 0 })),
        );
    });
});
