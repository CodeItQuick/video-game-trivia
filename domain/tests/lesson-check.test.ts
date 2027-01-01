import { describe, it, expect } from 'vitest';
import { claimsWithoutLesson, keyedQuestionCount, lessonProblems, sentenceCount } from '../scripts/checks/lesson-check.js';
import { allLessons } from '../src/lessons/index.js';
import { citationsByStem } from '../src/generated/practice-citations.js';
import type { PracticeCitation } from '../src/generated/practice-citations.js';
import type { Decide, Finding, Game, GameOption, GapGuesser, Lesson, Play, PlayedLesson, ReadLesson } from '../src/lessons/lesson.js';

const gradedCitation = (
    claimId: string,
    grade: PracticeCitation['grade'],
    claim = `Claim ${claimId} is 12.5 percent`,
    area = 'a',
    role: PracticeCitation['role'] = 'key',
): PracticeCitation => ({ area, claimId, claim, grade, boundary: '', role, sources: [] });

const citations = {
    'Stem one?': [gradedCitation('a-1', 'strong'), gradedCitation('a-2', 'moderate')],
    'Stem two?': [gradedCitation('a-3', 'folklore', 'Claim a-3 is folklore', 'a', 'distractor')],
    'Stem three?': [gradedCitation('a-4', 'retired'), gradedCitation('b-1', 'strong', 'Claim b-1', 'b')],
};

// 40 words, so a paragraph of 3 sentences is 120 words.
const word = 'word ';
const sentence = `${word.repeat(39)}end.`;
const threeSentences = [sentence, sentence, sentence];
const paragraph = threeSentences.join(' ');

const roundNumbers = [1, 2, 3];
const gameRounds = roundNumbers.map(n => ({ task: 't', options: [{ text: 'A', value: n }, { text: 'B', value: n + 10 }] as [GameOption, GameOption] }));

const finding: Finding = { heading: 'F', text: paragraph, claimId: 'a-1', check: { statement: 'S', verdict: 'True' }, badge: 'B' };

// A game lesson in the build order with the core and two picked games, the roulette and ship it. QUIZ-607, QUIZ-620, QUIZ-725.
// Five paragraphs of 120 words and two apply steps of 2 words: 604 words.
const valid: ReadLesson = {
    id: 'valid',
    area: 'a',
    title: 'Valid',
    claimIds: ['a-1', 'a-2', 'a-3'],
    headings: { idea: 'I', show: 'S', apply: 'A', close: 'C' },
    idea: paragraph,
    show: { illustrative: true, alt: 'alt', graphic: { kind: 'table', columns: ['x'], rows: [['y']] } },
    findings: [finding],
    myth: { claimId: 'a-3', heading: 'M', text: paragraph },
    game: { heading: 'G', question: 'Q', unit: '%', finding: 'F', claimId: 'a-1', illustrative: true, rounds: gameRounds },
    applyIntro: paragraph,
    apply: [{ text: 'Do it.', claimId: 'a-2', headline: 'H' }, { text: 'Then decide.' }],
    shipIt: { heading: 'S', scenario: 'X', options: [{ text: 'A', claimId: 'a-1', feedback: 'F' }, { text: 'B', feedback: 'G' }] },
    close: paragraph,
    order: ['idea', 'game', 'show', 'findings', 'myth', 'apply', 'shipIt', 'close', 'sources'],
};

const takeaway = { text: 'Then decide.' };

describe('lessonProblems', () => {
    it('accepts a valid lesson', () => {
        const problems = lessonProblems([valid], citations);
        expect(problems).toEqual([]);
    });

    // QUIZ-1408, QUIZ-1409, QUIZ-1410. A lesson that the player plays.
    const play: Play = { toy: 'temperature', study: 'One study.', claimId: 'a-1', note: 'A toy.' };
    const decide: Decide = {
        who: 'Sam',
        ask: 'Do I turn it down?',
        job: { title: 'The job', unit: 'ran', before: { label: 'Before', good: 4 }, after: { label: 'After', good: 9 } },
        options: [{ text: 'Leave it.', reply: 'It crashed.' }, { text: 'Turn it down.', reply: 'It ran.', right: true }, { text: 'Turn it up.', reply: 'Nine crashed.' }],
        walkedIn: 'Low means smarter.',
        leaving: 'Low means steadier.',
    };
    const bet = { saidIn: 'Said at lunch', belief: 'It always works.' };
    const played: PlayedLesson = {
        id: 'valid', area: 'a', title: 'Valid', claimIds: ['a-1', 'a-2', 'a-3'],
        bet, play, decide, prove: ['a-1', 'a-2'], order: ['bet', 'play', 'decide', 'close', 'sources'],
    };

    it('accepts a lesson with a toy and a call to make, and a folklore claim among its sources', () => {
        const problems = lessonProblems([played], citations);
        expect(problems).toEqual([]);
    });

    it.each<[string, object, string]>([
        ['a bet with no call to make', { bet }, 'valid: has bet, so it needs play, decide, prove'],
        ['a call to make with no toy', { bet, decide, prove: ['a-1'] }, 'valid: has bet, decide, prove, so it needs play'],
        ['a call to make with nothing to prove', { bet, play, decide }, 'valid: has bet, play, decide, so it needs prove'],
        ['a toy with no bet', { play, prove: ['a-1'] }, 'valid: has play, prove, so it needs bet, decide'],
    ])('reports %s', (_name, fields, problem) => {
        const halfPlayed = { ...valid, ...fields } as Lesson;

        const problems = lessonProblems([halfPlayed], citations);

        expect(problems).toEqual([problem]);
    });

    it.each<[string, Partial<PlayedLesson>, string[]]>([
        ['an order that leaves out the bet', { order: ['play', 'decide', 'close', 'sources'] }, ['valid: order leaves out bet']],
        ['a belief of 13 words', { bet: { ...bet, belief: 'One two three four five six seven eight nine ten eleven twelve thirteen.' } }, ['valid: belief has 13 words, over 12']],
        ['a toy whose claim the lesson does not list', { play: { ...play, claimId: 'b-1' } }, ['valid: play claim b-1 is not in claimIds']],
        ['a toy whose claim is folklore', { play: { ...play, claimId: 'a-3' } }, ['valid: play claim a-3 is folklore, not strong or moderate']],
        ['two options', { decide: { ...decide, options: decide.options.slice(1) } }, ['valid: decide has 2 options, not 3']],
        ['no right option', { decide: { ...decide, options: decide.options.map(option => ({ ...option, right: false })) } }, ['valid: decide has 0 right options, not 1']],
        ['a job that went well 11 times', { decide: { ...decide, job: { ...decide.job, after: { label: 'After', good: 11 } } } }, ['valid: "After" counts 11, not a whole number from 0 to 10']],
        ['a job that went well 2.5 times', { decide: { ...decide, job: { ...decide.job, before: { label: 'Before', good: 2.5 } } } }, ['valid: "Before" counts 2.5, not a whole number from 0 to 10']],
        ['a question of 41 words', { decide: { ...decide, ask: `${word.repeat(40)}end?` } }, ['valid: ask has 41 words, over 40']],
        ['no claims to prove', { prove: [] }, ['valid: decide has no claims to prove']],
        ['a claim to prove that the lesson does not list', { prove: ['a-1', 'b-1'] }, ['valid: prove names b-1, which is not in claimIds']],
        ['a claim to prove that is folklore', { prove: ['a-1', 'a-3'] }, ['valid: prove names a-3, which is folklore']],
        ['a page of the old lesson in the order', { order: ['bet', 'play', 'findings', 'decide', 'close', 'sources'] }, ['valid: order names findings, which the lesson does not have']],
    ])('reports %s', (_name, change, expected) => {
        const problems = lessonProblems([{ ...played, ...change }], citations);
        expect(problems).toEqual(expected);
    });

    // QUIZ-1428.
    const boss = { belief: 'Low means smarter.', leaving: 'Low means steadier.', excuses: ['It felt smarter.'] };
    it('accepts a boss that says what decide says', () => {
        const problems = lessonProblems([{ ...played, boss }], citations);
        expect(problems).toEqual([]);
    });

    it.each<[string, Lesson, string[]]>([
        ['another belief than decide', { ...played, boss: { ...boss, belief: 'Low is best.' } }, ['valid: the boss and decide say different things']],
        ['another last word than decide', { ...played, boss: { ...boss, leaving: 'Low is calmer.' } }, ['valid: the boss and decide say different things']],
        ['a lesson with a close', { ...valid, boss }, ['valid: has a boss, so it needs bossFight']],
        ['a belief of 13 words', { ...valid, close: undefined, bossFight: { notCovered: 'Memory.' }, boss: { ...boss, belief: 'One two three four five six seven eight nine ten eleven twelve thirteen.' } }, ['valid: boss belief has 13 words, over 12']],
    ])('reports a boss with %s', (_name, lesson, expected) => {
        const problems = lessonProblems([lesson], citations);
        expect(problems).toEqual(expected);
    });

    it('reports an unknown claim', () => {
        const problems = lessonProblems([{ ...valid, claimIds: [...valid.claimIds, 'zz-9'] }], citations);
        expect(problems)
            .toEqual(['valid: unknown claim zz-9']);
    });

    it('reports a used claim that is not in claimIds', () => {
        const problems = lessonProblems([{ ...valid, apply: [{ text: 'Do it.', claimId: 'a-4', headline: 'H' }, takeaway] }], citations);
        expect(problems)
            .toEqual(['valid: a-4 is used but not in claimIds']);
    });

    it('reports a myth that is not folklore', () => {
        const problems = lessonProblems([{ ...valid, claimIds: ['a-1', 'a-2'], myth: { claimId: 'a-2', heading: 'M', text: paragraph } }], citations);
        expect(problems)
            .toEqual(['valid: myth a-2 is not folklore']);
    });

    it('reports a folklore claim that is not the myth', () => {
        const order = ['idea', 'game', 'show', 'findings', 'apply', 'shipIt', 'close', 'sources'] satisfies Lesson['order'];

        const problems = lessonProblems([{ ...valid, myth: undefined, order }], citations);
        expect(problems)
            .toEqual(['valid: folklore claim a-3 is not the myth']);
    });

    it('reports a retired claim', () => {
        const problems = lessonProblems([{ ...valid, claimIds: [...valid.claimIds, 'a-4'] }], citations);
        expect(problems)
            .toEqual(['valid: claim a-4 is retired']);
    });

    it('reports a bars value missing from the claim text', () => {
        const bars = { kind: 'bars' as const, claimId: 'a-1', unit: 'percent', bars: [{ label: 'A', value: 99 }] };

        const problems = lessonProblems([{ ...valid, show: { ...valid.show, graphic: bars } }], citations);
        expect(problems)
            .toEqual(['valid: bars value 99 is not in the text of a-1']);
    });

    it('reports a question stem in the text', () => {
        const ideaWithStem = `${paragraph} Ask Stem one? now.`;

        const problems = lessonProblems([{ ...valid, idea: ideaWithStem }], citations);
        expect(problems)
            .toEqual(['valid: text contains the question stem "Stem one?"']);
    });

    it('reports more than 900 words, counting the apply steps', () => {
        const longStep = { text: `${word.repeat(300)}end.`, claimId: 'a-2', headline: 'H' };
        const problems = lessonProblems([{ ...valid, apply: [longStep, takeaway] }], citations);
        expect(problems)
            .toEqual(['valid: 903 words, over 900']);
    });

    const withBossFight = { ...valid, close: undefined, bossFight: { notCovered: 'Not this.' } };

    it('reports a lesson with both a close and a boss fight, and one with neither', () => {
        const bothProblems = lessonProblems([{ ...valid, bossFight: { notCovered: 'Not this.' } }], citations);
        expect(bothProblems)
            .toEqual(['valid: needs exactly one of close and bossFight']);
        const neitherProblems = lessonProblems([{ ...valid, close: undefined }], citations);
        expect(neitherProblems)
            .toEqual(['valid: needs exactly one of close and bossFight']);
    });

    it('reports a boss fight that links to an unknown lesson', () => {
        const problems = lessonProblems([{ ...withBossFight, bossFight: { notCovered: 'Not this.', seeLessonId: 'ghost' } }], citations);
        expect(problems)
            .toEqual(['valid: unknown lesson ghost']);
    });

    it('reports a paragraph of 1 sentence, with its first words', () => {
        const problems = lessonProblems([{ ...valid, findings: [{ ...finding, text: 'Just one sentence here.' }] }], citations);
        expect(problems)
            .toEqual(['valid: 1 sentences, outside 3 to 5, in "Just one sentence here."']);
    });

    it('reports a paragraph of 2 sentences', () => {
        const problems = lessonProblems([{ ...valid, close: 'One short reason. Then another.' }], citations);
        expect(problems)
            .toEqual(['valid: 2 sentences, outside 3 to 5, in "One short reason. Then another."']);
    });

    it('reports a paragraph of 7 sentences, cut to its first six words', () => {
        const problems = lessonProblems([{ ...valid, applyIntro: 'A. B. C. D. E. F. G.' }], citations);
        expect(problems)
            .toEqual(['valid: 7 sentences, outside 3 to 5, in "A. B. C. D. E. F."']);
    });

    it('reports an apply step of more than one sentence', () => {
        const problems = lessonProblems([{ ...valid, apply: [{ text: 'Do it. Then check it.', claimId: 'a-2', headline: 'H' }, takeaway] }], citations);
        expect(problems)
            .toEqual(['valid: apply step "Do it. Then check it." has 2 sentences']);
    });

    it('does not hold a one-sentence apply step to the paragraph rule', () => {
        const problems = lessonProblems([{ ...valid, apply: [{ text: 'Do it.' }, { text: 'Do it again.' }] }], citations);
        expect(problems)
            .toEqual([]);
    });

    it('reports a claim of the area that is in two lessons', () => {
        const problems = lessonProblems([valid, { ...valid, id: 'second' }], citations);
        expect(problems)
            .toEqual([
                'second: claim a-1 is also in valid',
                'second: claim a-2 is also in valid',
                'second: claim a-3 is also in valid',
            ]);
    });
});

// QUIZ-725.
describe('lessonProblems order', () => {
    it('accepts an order that names each page of the lesson once', () => {
        const order = ['idea', 'game', 'findings', 'myth', 'show', 'apply', 'shipIt', 'close', 'sources'] as const;

        const problems = lessonProblems([{ ...valid, order: [...order] }], citations);
        expect(problems).toEqual([]);
    });

    it('reports a page that the lesson does not have, and a page that the order leaves out', () => {
        const order = ['idea', 'gapGuesser', 'game', 'findings', 'myth', 'show', 'apply', 'close', 'sources'] as const;

        const problems = lessonProblems([{ ...valid, order: [...order] }], citations);
        expect(problems)
            .toEqual(['valid: order names gapGuesser, which the lesson does not have', 'valid: order leaves out shipIt']);
    });

    it('reports a page that the order names twice', () => {
        const order = ['idea', 'game', 'show', 'findings', 'myth', 'apply', 'shipIt', 'close', 'sources', 'idea'] as const;

        const problems = lessonProblems([{ ...valid, order: [...order] }], citations);
        expect(problems).toEqual(['valid: order names idea twice']);
    });
});

// QUIZ-726.
describe('lessonProblems findings', () => {
    // A finding that carries the myth takes the place of the myth page.
    const mythOnFinding = ['idea', 'game', 'findings', 'show', 'apply', 'shipIt', 'close', 'sources'] satisfies Lesson['order'];
    const withFindings = (findings: ReadLesson['findings'], order: Lesson['order'] = valid.order) => ({ ...valid, findings, order });

    it('accepts one page for each finding', () => {
        const lesson = withFindings([finding, { ...finding, claimId: 'a-2' }]);
        const problems = lessonProblems([lesson], citations);
        expect(problems).toEqual([]);
    });

    it('applies the sentence rule and the claim check of a why paragraph to a finding', () => {
        const lesson = withFindings([{ ...finding, text: sentence, claimId: 'a-4' }]);
        const problems = lessonProblems([lesson], citations);
        expect(problems)
            .toEqual(['valid: a-4 is used but not in claimIds', `valid: 1 sentences, outside 3 to 5, in "word word word word word word"`]);
    });

    it('reports a long statement and a long badge on a finding', () => {
        const long = 'one two three four five six seven eight nine';
        const longStatement = `${long} ${long} ${long}`;

        const lesson = withFindings([{ ...finding, check: { statement: longStatement, verdict: 'True' }, badge: long }]);
        const problems = lessonProblems([lesson], citations);
        expect(problems)
            .toEqual(['valid: statement "one two three four five six" has 27 words', 'valid: badge label "one two three four five six" has 9 words']);
    });

    it('reports a finding that shows a myth the lesson does not have', () => {
        const lesson = { ...withFindings([{ ...finding, withMyth: true }], mythOnFinding), claimIds: ['a-1', 'a-2'], myth: undefined };

        const problems = lessonProblems([lesson], citations);
        expect(problems).toEqual(['valid: a finding shows a myth that the lesson does not have']);
    });

    // QUIZ-730. The lesson with one finding has 604 words, and an aside of 8 sentences adds 320.
    it('counts the words of an aside toward the limit', () => {
        const asideSentences = Array.from({ length: 8 }, () => sentence);
        const asideText = asideSentences.join(' ');
        const aside = { heading: 'A', text: asideText };

        const lesson = withFindings([{ ...finding, aside }]);
        const problems = lessonProblems([lesson], citations);
        const firstProblem = problems.slice(0, 1);
        expect(firstProblem).toEqual(['valid: 924 words, over 900']);
    });

    it('reports an aside of more than 5 sentences', () => {
        const asideSentences = Array.from({ length: 6 }, () => 'Short.');
        const asideText = asideSentences.join(' ');
        const aside = { heading: 'A', text: asideText };

        const lesson = withFindings([{ ...finding, aside }]);
        const problems = lessonProblems([lesson], citations);
        expect(problems).toEqual(['valid: aside "Short. Short. Short. Short. Short. Short." has 6 sentences, over 5']);
    });

    it('takes the findings and a myth on a finding as pages of the order', () => {
        const lesson = withFindings([{ ...finding, withMyth: true }], mythOnFinding);
        const problems = lessonProblems([lesson], citations);
        expect(problems).toEqual([]);
    });
});

// QUIZ-727.
describe('lessonProblems with no apply page', () => {
    it('takes the ship-it answer as the takeaway of a lesson with no apply page', () => {
        const order = ['idea', 'game', 'show', 'findings', 'myth', 'shipIt', 'close', 'sources'] satisfies Lesson['order'];

        const problems = lessonProblems([{ ...valid, apply: undefined, applyIntro: undefined, order }], citations);
        expect(problems).toEqual([]);
    });

    it('reports apply steps with no paragraph above them', () => {
        const problems = lessonProblems([{ ...valid, applyIntro: undefined }], citations);
        expect(problems).toEqual(['valid: needs both or neither of apply and applyIntro']);
    });
});

// QUIZ-729.
const table = (claimIds: string[]) => ({ ...valid, show: { ...valid.show, graphic: { kind: 'table' as const, columns: ['x'], rows: [['y'], ['z']], claimIds } } });

describe('lessonProblems table row claims', () => {
    it('accepts one claim of the lesson for each row', () => {
        const lesson = table(['a-1', 'a-2']);
        const problems = lessonProblems([lesson], citations);
        expect(problems).toEqual([]);
    });

    it('reports a row claim count that is not the row count, and a claim that is not in claimIds', () => {
        const lesson = table(['a-4']);
        const problems = lessonProblems([lesson], citations);
        expect(problems)
            .toEqual(['valid: a-4 is used but not in claimIds', 'valid: table has 1 row claims for 2 rows']);
    });
});

const lineup = (cards: { label: string; bin: number; result: string }[]) =>
    ({ ...valid, show: { ...valid.show, graphic: { kind: 'lineup' as const, prompt: 'Sort.', bins: ['Up', 'Down'], cards } } });

describe('lessonProblems lineup', () => {
    it('accepts a lineup whose cards fill every bin', () => {
        const lesson = lineup([{ label: 'A', bin: 0, result: 'r' }, { label: 'B', bin: 1, result: 'r' }]);
        const problems = lessonProblems([lesson], citations);
        expect(problems).toEqual([]);
    });

    it('reports a card with no such bin, and a bin with no card', () => {
        const lesson = lineup([{ label: 'A', bin: 0, result: 'r' }, { label: 'B', bin: 2, result: 'r' }]);
        const problems = lessonProblems([lesson], citations);
        expect(problems).toEqual([
            'valid: lineup card "B" names bin 2, which does not exist',
            'valid: lineup bin "Down" has no card',
        ]);
    });
});

const twoGraded = (first?: string, second?: string) => ({
    ...valid,
    apply: [{ text: 'Do it.', claimId: 'a-2', headline: first }, { text: 'Do that.', claimId: 'a-1', headline: second }, { text: 'Try it.' }],
});

describe('lessonProblems apply headlines', () => {
    it('accepts headlines on every graded step and none on the ungraded one', () => {
        const lesson = twoGraded('Short', 'Short');
        const problems = lessonProblems([lesson], citations);
        expect(problems).toEqual([]);
    });

    it('reports a headline of more than 10 words', () => {
        const lesson = twoGraded('one two three four five six seven eight nine ten eleven', 'Short');
        const problems = lessonProblems([lesson], citations);
        expect(problems)
            .toEqual(['valid: headline "one two three four five six" has 11 words']);
    });

    it('reports a lesson where only some graded steps have a headline', () => {
        const lesson = twoGraded('Short');
        const problems = lessonProblems([lesson], citations);
        expect(problems)
            .toEqual(['valid: game lesson has graded apply steps without headlines']);
    });
});

const round = (a: number, b: number) => ({ task: 't', options: [{ text: 'A', value: a }, { text: 'B', value: b }] as [GameOption, GameOption] });

describe('lessonProblems game', () => {    const game: Game = { heading: 'G', question: 'Q', unit: '%', finding: 'F', claimId: 'a-1', illustrative: true, rounds: [round(1, 2), round(3, 4), round(5, 6)] };

    it('accepts a valid game', () => {
        const problems = lessonProblems([{ ...valid, game }], citations);
        expect(problems).toEqual([]);
    });

    it('reports a game claim that is not in claimIds', () => {
        const problems = lessonProblems([{ ...valid, game: { ...game, claimId: 'a-4' } }], citations);
        expect(problems)
            .toEqual(['valid: a-4 is used but not in claimIds']);
    });

    it('reports a round count that is not 3, and a tied round', () => {
        const rounds = [round(1, 2), round(7, 7)];
        const problems = lessonProblems([{ ...valid, game: { ...game, rounds } }], citations);
        expect(problems)
            .toEqual(['valid: game has 2 rounds, not 3', 'valid: game round 2 is a tie']);
    });

    it('reports a sourced value missing from the claim text, and accepts one in it', () => {
        const sourced = { ...game, illustrative: false, rounds: [round(12.5, 99), round(12.5, 12), round(12.5, 5)] };
        const problems = lessonProblems([{ ...valid, game: sourced }], citations);
        expect(problems)
            .toEqual(['valid: game value 99 is not in the text of a-1']);
    });
});

describe('lessonProblems gap guesser', () => {
    const round = { question: 'Q', min: 0, max: 50, low: 12.5, high: 12.5, unit: '%', claimId: 'a-1', reveal: 'R' };
    const guesser = (changes: Partial<typeof round>): GapGuesser => ({ heading: 'G', rounds: [{ ...round, ...changes }] });
    const order = ['idea', 'game', 'show', 'gapGuesser', 'findings', 'myth', 'apply', 'shipIt', 'close', 'sources'] satisfies Lesson['order'];

    it('accepts an answer in the slider and in the claim text', () => {
        const gapGuesser = guesser({});
        const problems = lessonProblems([{ ...valid, order, gapGuesser }], citations);
        expect(problems).toEqual([]);
    });

    it('reports a round claim that is not in claimIds', () => {
        const gapGuesser = guesser({ claimId: 'b-1' });
        const problems = lessonProblems([{ ...valid, order, gapGuesser }], citations);
        expect(problems)
            .toEqual(['valid: b-1 is used but not in claimIds', 'valid: gap guesser round 1: value 12.5 is not in the text of b-1']);
    });

    it('reports a low above its high, and an answer value missing from the claim text', () => {
        const gapGuesser = guesser({ low: 30 });
        const problems = lessonProblems([{ ...valid, order, gapGuesser }], citations);
        expect(problems).toEqual([
            'valid: gap guesser round 1 has a low above its high',
            'valid: gap guesser round 1: value 30 is not in the text of a-1',
        ]);
    });

    it('reports an answer outside the slider', () => {
        const gapGuesser = guesser({ max: 10 });
        const problems = lessonProblems([{ ...valid, order, gapGuesser }], citations);
        expect(problems)
            .toEqual(['valid: gap guesser round 1 has an answer outside the slider']);
    });

    it('accepts a value that the claim text writes with a thousands comma', () => {
        const commaCitations = { ...citations, 'Stem one?': [gradedCitation('a-1', 'strong', 'Claim a-1 is 2,500 tokens'), gradedCitation('a-2', 'moderate')] };
        const gapGuesser = guesser({ max: 3000, low: 2500, high: 2500 });
        const problems = lessonProblems([{ ...valid, order, gapGuesser }], commaCitations);
        expect(problems).toEqual([]);
    });
});

describe('lessonProblems detective', () => {
    const detective = {
        heading: 'D', case: 'C', solution: 'S', illustrative: true, suspects: ['A', 'B'], culprit: 1,
        clues: [{ label: 'L', text: 'T', claimId: 'a-1' }, { label: 'M', text: 'U' }],
    };
    const order = ['idea', 'game', 'show', 'findings', 'detective', 'myth', 'apply', 'shipIt', 'close', 'sources'] satisfies Lesson['order'];

    it('accepts a case whose culprit is a suspect', () => {
        const problems = lessonProblems([{ ...valid, order, detective }], citations);
        expect(problems).toEqual([]);
    });

    it('reports a clue claim that is not in claimIds, and a culprit with no such suspect', () => {
        const clues = [{ label: 'L', text: 'T', claimId: 'b-1' }];
        const problems = lessonProblems([{ ...valid, order, detective: { ...detective, clues, culprit: 2 } }], citations);
        expect(problems)
            .toEqual(['valid: b-1 is used but not in claimIds', 'valid: detective culprit 2 is not a suspect']);
    });
});

describe('lessonProblems ship it', () => {
    const shipIt = { heading: 'S', scenario: 'X', options: [{ text: 'A', claimId: 'a-1', feedback: 'F' }, { text: 'B', feedback: 'G' }] };

    it('accepts a game with one option that has no claim', () => {
        const problems = lessonProblems([{ ...valid, shipIt }], citations);
        expect(problems).toEqual([]);
    });

    it('reports a refuting claim that is not in claimIds, and a game with no answer', () => {
        const options = [{ text: 'A', claimId: 'b-1', feedback: 'F' }];
        const problems = lessonProblems([{ ...valid, shipIt: { ...shipIt, options } }], citations);
        expect(problems)
            .toEqual(['valid: b-1 is used but not in claimIds', 'valid: ship it has 0 options with no claim, not 1']);
    });

    it('reports a game with two options that have no claim', () => {
        const options = [{ text: 'A', feedback: 'F' }, { text: 'B', feedback: 'G' }];
        const problems = lessonProblems([{ ...valid, shipIt: { ...shipIt, options } }], citations);
        expect(problems)
            .toEqual(['valid: ship it has 2 options with no claim, not 1']);
    });
});

describe('lessonProblems game lesson', () => {
    it('accepts a game lesson far below the word floor', () => {
        const problems = lessonProblems([{ ...valid, idea: 'Short.', findings: [{ ...finding, text: 'Short.' }], myth: undefined, applyIntro: 'Short.', close: 'Short.' }], citations);
        const wordProblems = problems.filter(problem => {
            const isAboutWords = problem.includes('words');
            return isAboutWords;
        });
        expect(wordProblems).toEqual([]);
    });

    it('reports a graded apply step with no headline, and no takeaway step', () => {
        const bare = { ...valid, apply: [{ text: 'Do it.', claimId: 'a-2' }] };
        const problems = lessonProblems([bare], citations);
        expect(problems).toEqual([
            'valid: game lesson has graded apply steps without headlines',
            'valid: game lesson has no takeaway step',
        ]);
    });

    it('reports a game lesson with one picked game', () => {
        const order = ['idea', 'game', 'show', 'findings', 'myth', 'apply', 'close', 'sources'] satisfies Lesson['order'];

        const problems = lessonProblems([{ ...valid, shipIt: undefined, order }], citations);
        expect(problems)
            .toEqual(['valid: game lesson has 1 picked games, not 2 or more']);
    });
});

describe('sentenceCount', () => {
    it.each([
        { rule: 'ends a sentence at a period, a question mark or an exclamation mark before a space', text: 'It rose. Did it hold? It held!', expected: 3 },
        { rule: 'keeps a decimal number and a version number whole', text: 'It went from 13.62 to 43.13 percent. Llama-3.1-8B gained too.', expected: 2 },
        { rule: 'does not end a sentence after et al.', text: 'Smith et al. found it. It held.', expected: 2 },
        { rule: 'ends a sentence after a closing quote', text: 'She said "stop." Then it ended.', expected: 2 },
        { rule: 'counts trailing text with no end mark as a sentence', text: 'One. Two', expected: 2 },
    ])('$rule', ({ text, expected }) => {
        const count = sentenceCount(text);
        expect(count).toBe(expected);
    });
});

describe('claimsWithoutLesson', () => {
    it('lists strong and moderate keyed claims of the area that no lesson holds', () => {
        const lesson = { ...valid, claimIds: ['a-2'], myth: undefined, apply: [] };

        const claims = claimsWithoutLesson([lesson], citations, 'a');
        expect(claims).toEqual(['a-1']);
    });

    it('leaves out folklore, retired and other areas', () => {
        const claims = claimsWithoutLesson([], citations, 'a');
        expect(claims).toEqual(['a-1', 'a-2']);
    });
});

describe('keyedQuestionCount', () => {
    it('counts a question one time, and only for a key of the area of the lesson', () => {
        const lesson = { ...valid, area: 'a', claimIds: ['a-1', 'a-2', 'a-3', 'b-1'] };

        const count = keyedQuestionCount(lesson, citations);

        expect(count).toBe(1);
    });

    it('is 0 for a lesson whose claims key no question', () => {
        const lesson = { ...valid, area: 'a', claimIds: ['a-3', 'a-9'] };

        const count = keyedQuestionCount(lesson, citations);

        expect(count).toBe(0);
    });
});

describe('the shipped lessons', () => {
    // QUIZ-810. This check reads every lesson against every citation. Past 400 lessons it takes about 4 s alone and more under a full run, so it has its own timeout.
    it('have no problems', () => {
        const problems = lessonProblems(allLessons, citationsByStem);
        expect(problems).toEqual([]);
    }, 30_000);
});

const groupsOf = (...lessonIds: string[][]) => {
    const groups = lessonIds.map((ids, index) => ({ title: `G${index}`, lessonIds: ids }));
    return { [valid.area]: groups };
};

describe('lessonProblems groups', () => {
    it('reports a lesson in no group, a lesson in two, and an unknown id', () => {
        const other = { ...valid, id: 'other' };

        const groups = groupsOf([valid.id, 'ghost'], [valid.id]);
        const problems = lessonProblems([valid, other], citations, groups);
        const groupProblems = problems.filter(p => {
            const isAboutGroups = p.includes('group');
            return isAboutGroups;
        });
        expect(groupProblems)
            .toEqual(['other: in no a group', 'valid: in two a groups', 'a groups: unknown lesson ghost']);
    });

    it('skips the groups of an area with no lesson in the list', () => {
        const problems = lessonProblems([valid], citations, { elsewhere: [{ title: 'G', lessonIds: ['ghost'] }] });
        expect(problems).toEqual([]);
    });
});
