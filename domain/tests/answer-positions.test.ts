import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ConsoleWrapper } from '../src/console-wrapper.js';
import { Game } from '../src/game.js';
import { FolkloreQuestioner } from '../src/questioners/folklore-questioner.js';
import { GradeTheClaimQuestioner } from '../src/questioners/grade-the-claim-questioner.js';
import { TieredQuestioner } from '../src/questioners/tiered-questioner.js';
import { seededRandom } from './support/random.js';
import { TIER_LABELS } from './support/tiers.js';

// QUIZ-1231. A player cannot gain from "the third answer is usually right".
// `RoleTrackQuestioner` has no order of its own: it passes on the order of a branch.
const SITTINGS = 40;
const QUESTIONS_PER_SITTING = 100;

const numberedQuestions = (count: number) => Array.from({ length: count }, (_, index) => ({
    question: `Question ${index}`,
    a: `First wrong ${index}`,
    b: `Second wrong ${index}`,
    c: `Key ${index}`,
    e: `Third wrong ${index}`,
    explanation: `Explanation ${index}`,
}));
const tieredSitting = (count: number) => new TieredQuestioner(numberedQuestions(count), [], [], [], TIER_LABELS);

/**
The stored slot behind each displayed position, for each question of one sitting.
*/
function ordersOf(questioner: TieredQuestioner | FolkloreQuestioner | GradeTheClaimQuestioner): number[][] {
    return Array.from({ length: QUESTIONS_PER_SITTING }, () => {
        const [stem] = questioner.displayQuestionAndAnswers();
        // A questioner with no question left keeps its last order, and that would count twice.
        expect(stem).not.toBe('');
        return questioner.getCurrentAnswerOrdering();
    });
}

/**
How often the stored slot is at each of the four displayed positions.
*/
function positionCounts(orders: number[][], slot: number): number[] {
    return [0, 1, 2, 3].map(position => orders.filter(order => order[position] === slot).length);
}

function askedQuestions() {
    const game = new Game(tieredSitting(10), new ConsoleWrapper());
    game.add('Player');
    return Array.from({ length: 10 }, () => {
        game.askQuestion();
        return game.getLastQuestionDetails();
    });
}

beforeEach(() => {
    const draw = seededRandom(1231);
    vi.spyOn(Math, 'random').mockImplementation(draw);
});

afterEach(() => {
    vi.restoreAllMocks();
});

describe.each([
    ['TieredQuestioner', () => tieredSitting(QUESTIONS_PER_SITTING)],
    ['FolkloreQuestioner', () => new FolkloreQuestioner()],
    ['GradeTheClaimQuestioner', () => new GradeTheClaimQuestioner()],
])('the displayed positions of %s', (_, startSitting) => {
    // 4000 questions put a slot at a position 1000 times on average, with a standard
    // deviation of 27. A biased swap in the shuffle moves a count by 125 or more.
    it('hold each stored slot, the key too, about equally often', () => {
        const orders = Array.from({ length: SITTINGS }, () => ordersOf(startSitting())).flat();

        const counts = [0, 1, 2, 4].flatMap(slot => positionCounts(orders, slot));

        expect(counts).toHaveLength(16);
        expect(Math.min(...counts)).toBeGreaterThan(900);
        expect(Math.max(...counts)).toBeLessThan(1100);
    });

    it('differ between two sittings', () => {
        const first = ordersOf(startSitting());
        const second = ordersOf(startSitting());

        expect(second).not.toEqual(first);
    });
});

describe('a question after the shuffle', () => {
    it('keeps its own key and its own explanation', () => {
        const asked = askedQuestions().map(({ questionText, answers, correctAnswerIndex, explanation }) => [questionText, answers[correctAnswerIndex], explanation]);

        expect(asked).toHaveLength(10);
        expect(asked).toEqual(expect.arrayContaining([
            ['Question 0', 'Key 0', 'Explanation 0'],
            ['Question 4', 'Key 4', 'Explanation 4'],
            ['Question 9', 'Key 9', 'Explanation 9'],
        ]));
    });

    it('scores only the displayed key as correct, at each of the four positions', () => {
        const questioner = tieredSitting(10);
        const scored = Array.from({ length: 10 }, () => {
            const answers = questioner.displayQuestionAndAnswers().slice(1, 5);
            return { answers, correct: answers.filter((_, guess) => questioner.answer(guess).isCorrect) };
        });

        const keyPositions = scored.map(({ answers, correct }) => answers.indexOf(correct[0]));

        expect(new Set(keyPositions)).toEqual(new Set([0, 1, 2, 3]));
        expect(scored).toHaveLength(10);
        expect(new Set(scored.map(one => one.correct.join(' and ')))).toEqual(new Set([
            'Key 0', 'Key 1', 'Key 2', 'Key 3', 'Key 4', 'Key 5', 'Key 6', 'Key 7', 'Key 8', 'Key 9',
        ]));
    });
});
