import { describe, it, expect } from 'vitest';
import { bossQuestions, lessonBanks } from '../src/lessons/boss-fight.js';
import { allLessons } from '../src/lessons/index.js';
import { pickedGames } from '../scripts/checks/lesson-check.js';
import { citationsByStem } from '../src/generated/practice-citations.js';
import type { PracticeCitation } from '../src/generated/practice-citations.js';
import type { RawQuestion } from '../src/questioners/tiered-questioner.js';
import type { Lesson, ReadLesson } from '../src/lessons/lesson.js';

const cite = (claimId: string, role: PracticeCitation['role'] = 'key', area = 'a'): PracticeCitation =>
    ({ area, claimId, claim: '', grade: 'strong', boundary: '', role, sources: [] });
const raw = (question: string): RawQuestion => ({ question, a: 'Zeta', b: 'Alpha', c: 'Mu', e: 'Beta', explanation: `Why ${question}` });

const lesson = { id: 'l', area: 'a', claimIds: ['a-1', 'a-2'] } as Lesson;

describe('bossQuestions', () => {
    it('takes one question for each claim before a second for any claim', () => {
        const bank = [raw('One-a?'), raw('One-b?'), raw('Two-a?')];
        const citations = { 'One-a?': [cite('a-1')], 'One-b?': [cite('a-1')], 'Two-a?': [cite('a-2')] };

        const bossFight = bossQuestions(lesson, citations, bank);
        const asked = bossFight.map(q => q.question);

        expect(asked).toEqual(['One-a?', 'Two-a?', 'One-b?']);
    });

    it('skips a distractor citation and a citation of another area', () => {
        const bank = [raw('Distractor?'), raw('Elsewhere?')];
        const citations = { 'Distractor?': [cite('a-1', 'distractor')], 'Elsewhere?': [cite('a-1', 'key', 'b')] };

        const asked = bossQuestions(lesson, citations, bank);

        expect(asked).toEqual([]);
    });

    it('sorts the options and points the answer at the stored c option', () => {
        const citations = { 'One?': [cite('a-1')] };
        const bank = [raw('One?')];
        const [question] = bossQuestions(lesson, citations, bank);

        expect(question).toEqual({
            claimId: 'a-1', setup: '', question: 'One?', options: ['Alpha', 'Beta', 'Mu', 'Zeta'], answer: 2, explanation: 'Why One?',
        });
    });

    // QUIZ-1427.
    it('puts the right answer in another place each round', () => {
        const bank = [raw('One?'), raw('Two?'), raw('Three?')];
        const citations = { 'One?': [cite('a-1')], 'Two?': [cite('a-1')], 'Three?': [cite('a-1')] };

        const bossFight = bossQuestions(lesson, citations, bank);

        const places = bossFight.map(q => q.options.indexOf('Mu'));
        expect(places).toEqual([2, 0, 3]);
        expect(bossFight.map(q => q.answer)).toEqual([2, 0, 3]);
    });

    it('stops at five questions', () => {
        const stems = ['Q1?', 'Q2?', 'Q3?', 'Q4?', 'Q5?', 'Q6?'];
        const citationEntries = stems.map((stem): [string, PracticeCitation[]] => {
            const cited = [cite('a-1')];
            return [stem, cited];
        });
        const citations = Object.fromEntries(citationEntries);
        const bank = stems.map(stem => raw(stem));

        const bossFight = bossQuestions(lesson, citations, bank);

        expect(bossFight).toHaveLength(5);
    });

    // QUIZ-1410.
    it('asks three questions about the claims to prove, and no others', () => {
        const bank = [raw('One-a?'), raw('Two-a?'), raw('Two-b?'), raw('Two-c?'), raw('Two-d?')];
        const citations = { 'One-a?': [cite('a-1')], 'Two-a?': [cite('a-2')], 'Two-b?': [cite('a-2')], 'Two-c?': [cite('a-2')], 'Two-d?': [cite('a-2')] };

        const bossFight = bossQuestions({ ...lesson, prove: ['a-2'] }, citations, bank);
        const asked = bossFight.map(q => q.question);

        expect(asked).toEqual(['Two-a?', 'Two-b?', 'Two-c?']);
    });
});

describe('the shipped boss fights', () => {
    const bossLessons = allLessons.filter(shipped => 'prove' in shipped || shipped.bossFight);
    for (const shipped of bossLessons) {
        const title = `${shipped.id} has at least three questions`;
        it(title, () => {
            const count = bossQuestions(shipped, citationsByStem, lessonBanks[shipped.area]!).length;
            expect(count).toBeGreaterThanOrEqual(3);
        });
    }
});

const answersOf = (shipped: Lesson) => {
    const questions = bossQuestions(shipped, citationsByStem, lessonBanks[shipped.area]!);
    return questions.map(q => q.answer);
};

// QUIZ-1427. The top answer was right in all three questions of the first lesson.
describe('the places of the right answers', () => {
    it('are 0, 3 and 1 in the first lesson', () => {
        const first = allLessons.find(shipped => shipped.id === 'what-temperature-changes')!;
        expect(answersOf(first)).toEqual([0, 3, 1]);
    });

    it('are at least two in every shipped lesson with three questions or more', () => {
        const fights = allLessons.map(shipped => ({ id: shipped.id, answers: answersOf(shipped) }));
        const long = fights.filter(({ answers }) => answers.length >= 3);
        const onePlace = long.filter(({ answers }) => new Set(answers).size < 2);
        expect(long.length).toBeGreaterThan(300);
        expect(onePlace).toEqual([]);
    });
});

// A game lesson keeps its close only when its bank cannot fill a boss fight. QUIZ-607.
const canHoldBossFight = (shipped: Lesson) => bossQuestions(shipped, citationsByStem, lessonBanks[shipped.area]!).length >= 3;

describe('the shipped game lessons with a close', () => {
    it('each has fewer than three boss questions', () => {
        const readLessons = allLessons.filter((shipped): shipped is ReadLesson => !('decide' in shipped));
        const gameLessons = readLessons.filter(shipped => {
            const games = pickedGames(shipped);
            return games.length > 0;
        });
        const closeLessons = gameLessons.filter(shipped => shipped.close);
        const bossReady = closeLessons.filter(shipped => canHoldBossFight(shipped));
        const bossReadyIds = bossReady.map(shipped => shipped.id);
        expect(bossReadyIds).toEqual([]);
    });
});

// QUIZ-1429.
describe('the excuses of the shipped bosses', () => {
    const withBoss = allLessons.filter(shipped => shipped.boss);
    it.each(withBoss.map(shipped => [shipped.id, shipped] as const))('are one for each question of %s', (_id, shipped) => {
        const questions = bossQuestions(shipped, citationsByStem, lessonBanks[shipped.area]!);
        expect(shipped.boss!.excuses).toHaveLength(questions.length);
    });
});
