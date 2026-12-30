import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { TieredQuestioner, RawQuestion } from '../src/questioners/tiered-questioner.js';
import { Question } from '../src/question.js';
import { questionKey } from '../src/question-key.js';
import { indicesOtherThan } from './support/games.js';
import { byCodeUnit, sortedCopy } from './support/sorting.js';
import {
    OpenTieredQuestioner,
    climb,
    correctAnswerSlotCounts,
    drawCategories,
    drawStems,
    drawStemsAndCategories,
    fall,
    orderingTable,
    questionerWithNamedTiers,
    tierQuestions,
    TIER_LABELS,
} from './support/tiers.js';
import { seededRandom } from './support/random.js';

const makeStubs = (n: number, mmr: number = 100): RawQuestion[] =>
    Array.from({ length: n }, (_, index) => ({
        question: `Question ${index}?`,
        a: 'wrong1', b: 'wrong2', c: 'correct', d: 'partial',
        e: 'wrong3', f: 'wrong4',
        mmr,
        tags: ['test']
    }));

const ascending = (left: number, right: number): number => left - right;

const labels = {
    easy:    'Easy Label',
    medium:  'Medium Label',
    hard:    'Hard Label',
    extreme: 'Extreme Label'
};

function makeQuestioner() {
    const easyStubs = makeStubs(20, 100);
    const mediumStubs = makeStubs(20, 200);
    const hardStubs = makeStubs(20, 300);
    const extremeStubs = makeStubs(20, 400);
    const questioner = new TieredQuestioner(
        easyStubs,
        mediumStubs,
        hardStubs,
        extremeStubs,
        labels
    );
    return questioner;
}

describe('TieredQuestioner', () => {
    it('displayCategory() returns easy label at start (starts at easy)', () => {
        const q = makeQuestioner();
        const category = q.displayCategory();
        expect(category).toBe('Easy Label');
    });

    it('getAnswerCount() returns 4 at easy difficulty (starting difficulty)', () => {
        const q = makeQuestioner();
        const answerCount = q.getAnswerCount();
        expect(answerCount).toBe(4);
    });

    it('onAnswerResult(2, 0) increases difficulty from easy to medium and signals resetCorrect', () => {
        const q = makeQuestioner();
        const result = q.onAnswerResult(2, 0);
        expect(result.resetCorrect).toBe(true);
        expect(result.resetWrong).toBe(false);
        const category = q.displayCategory();
        expect(category).toBe('Medium Label');
    });

    it('onAnswerResult(0, 3) stays at easy, the lowest difficulty, and signals resetWrong', () => {
        const q = makeQuestioner();
        const result = q.onAnswerResult(0, 3);
        expect(result.resetCorrect).toBe(false);
        expect(result.resetWrong).toBe(true);
        const category = q.displayCategory();
        expect(category).toBe('Easy Label');
    });

    it('getAnswerCount() still returns 4 after climbing to hard difficulty', () => {
        const q = makeQuestioner();
        // easy → medium → hard (two climbs of 2 correct each)
        q.onAnswerResult(2, 0);
        q.onAnswerResult(2, 0);
        const answerCount = q.getAnswerCount();
        const category = q.displayCategory();
        expect(answerCount).toBe(4);
        expect(category).toBe('Hard Label');
    });

    it('draws from the whole of an uneven tier, not the size of the smallest one', () => {
        // dev-questions is easy 50 / medium 162 / hard 170 / extreme 167. A
        // Math.min across the four truncated every tier to 50, hiding 349
        // questions from every player. A short easy tier must not cap medium.
        const shortEasyTier = makeStubs(2);
        const mediumTier = makeStubs(12);
        const hardTier = makeStubs(12);
        const extremeTier = makeStubs(12);
        const questioner = new TieredQuestioner(
            shortEasyTier, mediumTier, hardTier, extremeTier, labels
        );
        questioner.onAnswerResult(2, 0);

        const stems = drawStems(questioner, 12);
        const distinctStemCount = new Set(stems).size;

        expect(distinctStemCount).toBe(12);
    });

    it('totalQuestionsNeeded is 10', () => {
        const q = makeQuestioner();
        expect(q.totalQuestionsNeeded).toBe(10);
    });

    it('getPersonalityType() returns undefined', () => {
        const q = makeQuestioner();
        const personalityType = q.getPersonalityType();
        expect(personalityType).toBeUndefined();
    });

    it('getPersonalityScores() returns undefined', () => {
        const q = makeQuestioner();
        const personalityScores = q.getPersonalityScores();
        expect(personalityScores).toBeUndefined();
    });

    it('displayQuestionAndAnswers() returns 7-element array with four answers and two empty slots', () => {
        const q = makeQuestioner();
        const result = q.displayQuestionAndAnswers();
        expect(result).toHaveLength(7);
        expect(result[0]).toMatch(/^Question \d+\?$/); // a makeStubs stem
        expect(result[5]).toBe('');
        expect(result[6]).toBe('');
    });

    it('displayQuestionAndAnswers() offers a, b, c and e, never d or f', () => {
        const q = makeQuestioner();

        // Twenty draws, because the four are shuffled: one draw could pass by
        // luck. Asserting the whole set at once names the draw that differed.
        const draws = Array.from({ length: 20 }, () => {
            const displayed = q.displayQuestionAndAnswers();
            const displayedAnswers = displayed.slice(1, 5);
            const sortedAnswers = sortedCopy(displayedAnswers, byCodeUnit);
            return sortedAnswers;
        });

        const theFourAnswersPerDraw = draws.map(() => ['correct', 'wrong1', 'wrong2', 'wrong3']);
        expect(draws).toEqual(theFourAnswersPerDraw);
    });

    it('offers every ordering of the four displayed answers, and no others', () => {
        // The table decides which slot the correct answer lands in. A corrupted
        // or missing row biases that, which is an anti-cheat property and not
        // just a shuffle: a candidate who learns "c is usually third" scores
        // without knowing anything.
        const table = orderingTable();

        expect(table).toHaveLength(24);
        const sortedRows = table.map(row => {
            const sortedRow = sortedCopy(row, ascending);
            return sortedRow;
        });
        const theFourSlotsPerRow = table.map(() => [0, 1, 2, 4]);
        expect(sortedRows).toEqual(theFourSlotsPerRow);
    });

    it('lands the correct answer in each display slot equally often', () => {
        const slotCounts = correctAnswerSlotCounts();
        expect(slotCounts).toEqual([6, 6, 6, 6]);
    });

    it('draws each difficulty from its own pool', () => {
        const q = questionerWithNamedTiers();

        const easy = q.displayQuestionAndAnswers()[0];
        climb(q, 1);
        const medium = q.displayQuestionAndAnswers()[0];
        climb(q, 1);
        const hard = q.displayQuestionAndAnswers()[0];
        climb(q, 1);
        const extreme = q.displayQuestionAndAnswers()[0];

        const stemsByTier = [easy, medium, hard, extreme];
        const tierWords = stemsByTier.map(stem => {
            const [firstWord] = stem.split(' ', 1);
            return firstWord;
        });

        expect(tierWords).toEqual(['easy', 'medium', 'hard', 'extreme']);
    });

    it('climbs and falls through every difficulty in turn', () => {
        // The ladder was only tested one rung up. A wrong mapping in the middle
        // would strand a candidate at a difficulty that does not match them.
        const climbing = questionerWithNamedTiers(1);
        const climbedTiers = climb(climbing, 3);
        expect(climbedTiers).toEqual(['medium', 'hard', 'extreme']);

        const falling = questionerWithNamedTiers(1);
        climb(falling, 3);
        const fallenTiers = fall(falling, 3);
        expect(fallenTiers).toEqual(['hard', 'medium', 'easy']);
    });

    it('never serves the same question twice', () => {
        const q = questionerWithNamedTiers(20);
        const stems = drawStems(q, 20);
        const distinctStemCount = new Set(stems).size;

        expect(distinctStemCount).toBe(20);
    });

    // QUIZ-074 changed this. A tier can empty inside one sitting, and a
    // returning player can arrive with it already empty, so a blank question
    // was reachable in normal play rather than only in a contrived bank.
    it('draws from the nearest stocked tier when its own has run out', () => {
        const easyTier = tierQuestions('easy', 1);
        const mediumTier = tierQuestions('medium', 1);
        const hardTier = tierQuestions('hard', 1);
        const extremeTier = tierQuestions('extreme', 1);
        const q = new TieredQuestioner(
            easyTier, mediumTier,
            hardTier, extremeTier, TIER_LABELS,
        );
        q.displayQuestionAndAnswers();

        const [stem] = q.displayQuestionAndAnswers();
        expect(stem).toContain('medium');
    });

    it('says which tier the question actually came from', () => {
        const easyTier = tierQuestions('easy', 1);
        const mediumTier = tierQuestions('medium', 1);
        const hardTier = tierQuestions('hard', 1);
        const extremeTier = tierQuestions('extreme', 1);
        const q = new TieredQuestioner(
            easyTier, mediumTier,
            hardTier, extremeTier, TIER_LABELS,
        );
        q.displayQuestionAndAnswers();
        q.displayQuestionAndAnswers();

        const category = q.getCurrentCategory();
        expect(category).toBe('medium');
    });

    it('goes blank only once every tier is empty', () => {
        const easyTier = tierQuestions('easy', 1);
        const mediumTier = tierQuestions('medium', 1);
        const hardTier = tierQuestions('hard', 1);
        const extremeTier = tierQuestions('extreme', 1);
        const q = new TieredQuestioner(
            easyTier, mediumTier,
            hardTier, extremeTier, TIER_LABELS,
        );
        drawStems(q, 4);

        const displayed = q.displayQuestionAndAnswers();
        expect(displayed).toEqual(['', '', '', '', '', '', '']);
    });

    it('reports the default mmr before any question is asked', () => {
        const mmrQuestioner = questionerWithNamedTiers();
        const tagsQuestioner = questionerWithNamedTiers();

        const mmr = mmrQuestioner.getCurrentQuestionMmr();
        const tags = tagsQuestioner.getCurrentQuestionTags();

        expect(mmr).toBe(100);
        expect(tags).toEqual([]);
    });

    it('answer() returns isCorrect true when correct answer position is chosen', () => {
        const q = makeQuestioner();
        q.displayQuestionAndAnswers();
        const ordering = q.getCurrentAnswerOrdering();
        const correctIndex = ordering.indexOf(2);
        const result = q.answer(correctIndex);
        expect(result.isCorrect).toBe(true);
    });

    it('getCurrentQuestion() carries the explanation when the bank supplies one', () => {
        const mediumStubs = makeStubs(1);
        const hardStubs = makeStubs(1);
        const extremeStubs = makeStubs(1);
        const q = new TieredQuestioner(
            [{ question: 'Q?', a: 'w1', b: 'w2', c: 'right', e: 'w3', explanation: 'Because.' }],
            mediumStubs, hardStubs, extremeStubs, labels
        );
        q.displayQuestionAndAnswers();
        const current = q.getCurrentQuestion();
        const explanation = current?.explanation();
        expect(explanation).toBe('Because.');
    });

    it('getCurrentQuestion() takes its key from the id of the bank question', () => {
        const q = new TieredQuestioner(
            [{ question: 'Q?', a: 'w1', b: 'w2', c: 'right', e: 'w3', id: 'kept-key' }],
            makeStubs(1), makeStubs(1), makeStubs(1), labels
        );
        q.displayQuestionAndAnswers();
        const current = q.getCurrentQuestion() as Question;
        const key = questionKey(current);
        expect(key).toBe('kept-key');
    });

    // QUIZ-1207. The intent stays in the bank file, so no route can send it.
    it('getCurrentQuestion() holds no field of the intent of the bank question', () => {
        const intent = {
            learningObjective: 'Name the cause of a test that fails only inside the suite',
            assessmentType: 'diagnosis',
            intendedAudience: 'a junior tester',
            requiredKnowledge: [],
            essentialContext: [],
            evidenceClaimIds: [],
            needsSoftwareKnowledge: true,
            reasoning: 'analyze',
            depthException: 'A reason',
        };
        const q = new TieredQuestioner(
            [{ question: 'Q?', a: 'w1', b: 'w2', c: 'right', e: 'w3', intent }],
            makeStubs(1), makeStubs(1), makeStubs(1), labels
        );
        q.displayQuestionAndAnswers();
        const current = q.getCurrentQuestion() as Question;
        const fields = Object.keys(current);
        expect(fields).toEqual(['_message', '_answers', '_mmr', '_tags', '_explanation', '_citations', '_setup', '_id']);
    });

    it('getCurrentQuestion() reports an empty explanation when the bank omits one', () => {
        const q = makeQuestioner();
        q.displayQuestionAndAnswers();
        const current = q.getCurrentQuestion();
        const explanation = current?.explanation();
        expect(explanation).toBe('');
    });

    it('getCurrentQuestion() attaches researched citations by matching the question stem', () => {
        // Verbatim stem from senior-tester.ts#2, which the software_testing
        // ledger keys to claim -17. If the stem is reworded, the generator
        // fails the build before this test can go stale.
        const stem = 'What is the strongest case for changing it?';
        const mediumStubs = makeStubs(1);
        const hardStubs = makeStubs(1);
        const extremeStubs = makeStubs(1);
        const q = new TieredQuestioner(
            [{ question: stem, a: 'w1', b: 'w2', c: 'right', e: 'w3' }],
            mediumStubs, hardStubs, extremeStubs, labels, 'software_testing'
        );
        q.displayQuestionAndAnswers();

        const current = q.getCurrentQuestion()!;
        const citations = current.citations();
        const key = citations.find(citation => citation.role === 'key');
        expect(key?.claimId).toBe('software_testing-17');
        expect(key?.grade).toBe('strong');
        // The three sources src/generated/practice-citations.ts lists for that stem.
        const sourceNumbers = key?.sources.map(source => source.n);
        expect(sourceNumbers).toEqual([18, 22, 23]);
    });

    it('getCurrentQuestion() reports no citations for a question outside any ledger', () => {
        const q = makeQuestioner();
        q.displayQuestionAndAnswers();
        const current = q.getCurrentQuestion();
        const citations = current?.citations();
        expect(citations).toEqual([]);
    });

    it('answer() gives no partial credit - every answer but c scores zero', () => {
        const q = makeQuestioner();
        q.displayQuestionAndAnswers();
        const ordering = q.getCurrentAnswerOrdering();
        const correctIndex = ordering.indexOf(2);
        const wrongGuesses = indicesOtherThan(correctIndex, 4);

        const scored = wrongGuesses.map(guess => {
            const result = q.answer(guess);
            return { guess, ...result };
        });
        const allScoreZero = wrongGuesses.map(guess => ({ guess, isCorrect: false, partialCredit: 0 }));

        expect(scored).toEqual(allScoreZero);
    });
});


// QUIZ-075. The climb and the fall were already finished; only the memory of
// where a player got to was missing.
describe('TieredQuestioner resuming a returning player', () => {
    const TIERS = ['easy', 'medium', 'hard', 'extreme'] as const;

    for (const tier of TIERS) {
        const startsAtTierTitle = `starts a sitting at ${tier} when the player reached it`;
        it(startsAtTierTitle, () => {
            const questioner = makeQuestioner();

            questioner.resumeAt(tier);
            questioner.displayQuestionAndAnswers();

            const category = questioner.getCurrentCategory();
            expect(category).toBe(tier);
        });

        const namesTierLabelTitle = `names the ${tier} label after resuming there`;
        it(namesTierLabelTitle, () => {
            const questioner = makeQuestioner();

            questioner.resumeAt(tier);
            questioner.displayQuestionAndAnswers();

            const category = questioner.displayCategory();
            expect(category).toBe(labels[tier]);
        });
    }

    it('starts a player who reached nothing at easy', () => {
        const questioner = makeQuestioner();

        questioner.displayQuestionAndAnswers();

        const category = questioner.getCurrentCategory();
        expect(category).toBe('easy');
    });

    it('climbs from the tier it resumed at, rather than from easy', () => {
        const questioner = makeQuestioner();

        questioner.resumeAt('hard');
        questioner.onAnswerResult(2, 0);

        const category = questioner.getCurrentCategory();
        expect(category).toBe('extreme');
    });
});


// The tiers are private, and a question can only be prioritised as itself,
// so the bank is read through the questioner rather than rebuilt here.
const tier = (questioner: TieredQuestioner, name: 'easy' | 'hard') =>
    (questioner as unknown as Record<string, Question[]>)[name]!;

// QUIZ-079. A wrong answer comes back ahead of the tier's unseen questions.
describe('TieredQuestioner asking a requeued question first', () => {
    it('draws a requeued question before the unseen ones in its tier', () => {
        const questioner = questionerWithNamedTiers();
        const requeued = tier(questioner, 'easy')[7]!;

        questioner.prioritise([requeued]);

        const [stem] = questioner.displayQuestionAndAnswers();
        const requeuedStem = requeued.message();
        expect(stem).toBe(requeuedStem);
    });

    it('draws each requeued question once, then goes back to the bank', () => {
        const questioner = questionerWithNamedTiers();
        const requeued = [tier(questioner, 'easy')[3]!, tier(questioner, 'easy')[9]!];

        questioner.prioritise(requeued);
        const drawn = drawStems(questioner, 3);

        const requeuedStems = requeued.map(question => {
            const stem = question.message();
            return stem;
        });
        const firstTwoDrawn = drawn.slice(0, 2);

        const sortedFirstTwoDrawn = sortedCopy(firstTwoDrawn, byCodeUnit);
        const sortedRequeuedStems = sortedCopy(requeuedStems, byCodeUnit);
        expect(sortedFirstTwoDrawn).toEqual(sortedRequeuedStems);
        expect(requeuedStems).not.toContain(drawn[2]);
    });

    it('leaves a requeued question in another tier alone until the player is there', () => {
        const questioner = questionerWithNamedTiers();
        const requeued = tier(questioner, 'hard')[0]!;

        questioner.prioritise([requeued]);

        const [stem] = questioner.displayQuestionAndAnswers();
        const requeuedStem = requeued.message();
        expect(stem).not.toBe(requeuedStem);
    });
});

/**
QUIZ-153. A branch sitting draws the planned mix instead of climbing to
where the player stops. The role test keeps the climb, because its
Junior-to-Staff result is only meaningful as a stall point.
*/
describe('TieredQuestioner drawing without a climb', () => {
    afterEach(() => vi.restoreAllMocks());

    it('climbs by default, so the role test is unchanged', () => {
        const questioner = questionerWithNamedTiers();

        const isRandomDraw = questioner.isRandomDraw();
        const result = questioner.onAnswerResult(2, 0);

        expect(isRandomDraw).toBe(false);
        expect(result.resetCorrect).toBe(true);
    });

    it('does not climb on two correct answers once set to draw the mix', () => {
        const questioner = questionerWithNamedTiers();
        questioner.drawPlannedMix();

        const result = questioner.onAnswerResult(2, 0);
        expect(result).toEqual({ resetCorrect: false, resetWrong: false });
    });

    it('does not drop on three wrong answers once set to draw the mix', () => {
        const questioner = questionerWithNamedTiers();
        questioner.drawPlannedMix();

        const result = questioner.onAnswerResult(0, 3);
        expect(result).toEqual({ resetCorrect: false, resetWrong: false });
    });

    // The climbing draw starts at easy and needs two correct answers to leave
    // it, so an untouched sitting stays on the bottom rung. Fifteen draws of a
    // twenty-question tier, so the tier never empties: an empty one would move
    // the draw by exhaustion rather than by climbing, which is QUIZ-074's guard
    // and not the behaviour under test here.
    it('is what makes a hard question reachable without answering anything', () => {
        const climbing = questionerWithNamedTiers();

        const categories = drawCategories(climbing, 15);
        const seen = new Set(categories);

        expect([...seen]).toEqual(['easy']);
    });

    it('ignores a stored tier, because a random draw has nowhere to resume to', () => {
        const questioner = questionerWithNamedTiers();
        questioner.drawPlannedMix();

        questioner.resumeAt('extreme');

        // The draw picks its own tier, so the stored one must not survive as
        // the reported category of the next question.
        const randomSpy = vi.spyOn(Math, 'random');
        const seededDraw = seededRandom(1);
        randomSpy.mockImplementation(seededDraw);
        const drawnCategories = drawCategories(questioner, 40);
        const categories = new Set(drawnCategories);
        expect(categories.size).toBeGreaterThan(1);
    });

    it('still resumes at a stored tier when it climbs', () => {
        const questioner = questionerWithNamedTiers();

        questioner.resumeAt('hard');

        const category = questioner.getCurrentCategory();
        expect(category).toBe('hard');
    });

    // QUIZ-074 lets a returning player arrive with tiers already emptied, and a
    // tier can empty inside one sitting. Neither may blank the question.
    it('never draws from an empty tier', () => {
        const emptyEasyTier = tierQuestions('easy', 0);
        const emptyMediumTier = tierQuestions('medium', 0);
        const stockedHardTier = tierQuestions('hard', 5);
        const emptyExtremeTier = tierQuestions('extreme', 0);
        const questioner = new OpenTieredQuestioner(
            emptyEasyTier,
            emptyMediumTier,
            stockedHardTier,
            emptyExtremeTier,
            TIER_LABELS,
        );
        questioner.drawPlannedMix();

        const drawn = drawStemsAndCategories(questioner, 5);
        const anyStem: unknown = expect.stringMatching(/./);
        const hardStem = { stem: anyStem, category: 'hard' };
        const fiveHardStems = Array.from({ length: 5 }, () => hardStem);

        expect(drawn).toEqual(fiveHardStems);
    });

    it('answers a blank question only when the whole bank is spent', () => {
        const emptyEasyTier = tierQuestions('easy', 0);
        const emptyMediumTier = tierQuestions('medium', 0);
        const emptyHardTier = tierQuestions('hard', 0);
        const emptyExtremeTier = tierQuestions('extreme', 0);
        const questioner = new OpenTieredQuestioner(
            emptyEasyTier,
            emptyMediumTier,
            emptyHardTier,
            emptyExtremeTier,
            TIER_LABELS,
        );
        questioner.drawPlannedMix();

        const displayed = questioner.displayQuestionAndAnswers();
        expect(displayed).toEqual(['', '', '', '', '', '', '']);
    });
});

// QUIZ-1350. The four tiers of a questioner, with this many questions in each one.
function questionerDrawingTheMix(easy: number, medium: number, hard: number, extreme: number): OpenTieredQuestioner {
    const easyTier = tierQuestions('easy', easy);
    const mediumTier = tierQuestions('medium', medium);
    const hardTier = tierQuestions('hard', hard);
    const extremeTier = tierQuestions('extreme', extreme);
    const questioner = new OpenTieredQuestioner(easyTier, mediumTier, hardTier, extremeTier, TIER_LABELS);
    questioner.drawPlannedMix();
    return questioner;
}

function countsOf(categories: string[]) {
    const countOf = (tierName: string) => categories.filter(category => category === tierName).length;
    return { easy: countOf('easy'), medium: countOf('medium'), hard: countOf('hard'), extreme: countOf('extreme') };
}

const useSeed = (seed: number) => {
    const randomSpy = vi.spyOn(Math, 'random');
    const seededDraw = seededRandom(seed);
    randomSpy.mockImplementation(seededDraw);
};

const questionsOfTier = (questioner: TieredQuestioner, count: number, tierName: string) => {
    const questions = questioner.allQuestions();
    const ofTier = questions.filter(question => question.tags()[0] === tierName);
    const firstOfTier = ofTier.slice(0, count);
    return firstOfTier;
};

describe('TieredQuestioner drawing the planned mix of difficulty', () => {
    beforeEach(() => useSeed(1));
    afterEach(() => vi.restoreAllMocks());

    it.each([1, 2, 3])('draws two junior, five mid and three senior questions with seed %i', seed => {
        useSeed(seed);
        const questioner = questionerDrawingTheMix(20, 20, 20, 20);

        const categories = drawCategories(questioner, 10);

        const counts = countsOf(categories);
        expect(counts).toEqual({ easy: 2, medium: 5, hard: 3, extreme: 0 });
    });

    it.each([
        ['junior', 0, 'easy'],
        ['mid', 0.5, 'medium'],
        ['senior', 0.99, 'hard'],
    ])('can start with a %s question', (_name, draw, expected) => {
        vi.spyOn(Math, 'random').mockReturnValue(draw);
        const questioner = questionerDrawingTheMix(20, 20, 20, 20);

        const categories = drawCategories(questioner, 1);

        expect(categories).toEqual([expected]);
    });

    // A page load during a sitting draws again, so a sitting can draw more than ten times.
    it('starts the mix again after the tenth draw', () => {
        const questioner = questionerDrawingTheMix(20, 20, 20, 20);

        const categories = drawCategories(questioner, 20);

        const counts = countsOf(categories);
        expect(counts).toEqual({ easy: 4, medium: 10, hard: 6, extreme: 0 });
    });

    it.each([
        ['three junior mistakes', 'easy', 3, { easy: 3, medium: 4, hard: 3, extreme: 0 }],
        ['three mid mistakes', 'medium', 3, { easy: 2, medium: 5, hard: 3, extreme: 0 }],
        ['one staff mistake', 'extreme', 1, { easy: 2, medium: 5, hard: 2, extreme: 1 }],
    ])('asks %s first, each one in the place of a planned question', (_name, tierName, count, expected) => {
        const questioner = questionerDrawingTheMix(20, 20, 20, 20);
        const mistakes = questionsOfTier(questioner, count, tierName);
        questioner.prioritise(mistakes);

        const drawn = drawStemsAndCategories(questioner, 10);

        const firstStems = drawn.slice(0, count).map(draw => draw.stem);
        const mistakeStems = mistakes.map(question => question.message());
        const categories = drawn.map(draw => draw.category);
        const counts = countsOf(categories);
        expect(firstStems).toEqual(mistakeStems);
        expect(counts).toEqual(expected);
    });

    it.each([
        ['junior', [1, 20, 20, 20], { easy: 1, medium: 6, hard: 3, extreme: 0 }],
        ['mid', [20, 2, 20, 20], { easy: 5, medium: 2, hard: 3, extreme: 0 }],
        ['senior', [20, 20, 1, 20], { easy: 2, medium: 7, hard: 1, extreme: 0 }],
        ['junior and mid', [0, 0, 20, 20], { easy: 0, medium: 0, hard: 10, extreme: 0 }],
    ] as const)('fills a short %s tier from the nearest tier with questions', (_name, [easy, medium, hard, extreme], expected) => {
        const questioner = questionerDrawingTheMix(easy, medium, hard, extreme);

        const categories = drawCategories(questioner, 10);

        const counts = countsOf(categories);
        expect(counts).toEqual(expected);
    });

    it('reaches the staff tier when the other tiers cannot fill the sitting', () => {
        const questioner = questionerDrawingTheMix(3, 0, 2, 20);

        const categories = drawCategories(questioner, 10);

        const counts = countsOf(categories);
        expect(counts).toEqual({ easy: 3, medium: 0, hard: 2, extreme: 5 });
    });
});

// QUIZ-885. The player filter reads and narrows the bank through these, not through the private tiers.
describe('TieredQuestioner listing and narrowing its bank', () => {
    it('lists every question of the four tiers, easy first', () => {
        const questioner = questionerWithNamedTiers(1);

        const questions = questioner.allQuestions();
        const stems = questions.map(question => {
            const stem = question.message();
            return stem;
        });
        expect(stems).toEqual([
            'easy question 0?', 'medium question 0?', 'hard question 0?', 'extreme question 0?',
        ]);
    });

    it('keeps only the questions that pass the test, in every tier', () => {
        const questioner = questionerWithNamedTiers(2);

        questioner.keepOnly(question => {
            const stem = question.message();
            const isSecond = stem.endsWith('1?');
            return isSecond;
        });

        const questions = questioner.allQuestions();
        const stems = questions.map(question => {
            const stem = question.message();
            return stem;
        });
        expect(stems).toEqual([
            'easy question 1?', 'medium question 1?', 'hard question 1?', 'extreme question 1?',
        ]);
    });
});
