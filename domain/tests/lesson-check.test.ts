import { describe, it, expect } from 'vitest';
import { claimsWithoutLesson, lessonProblems, sentenceCount } from '../scripts/checks/lesson-check.js';
import { allLessons } from '../src/lessons/index.js';
import { citationsByStem } from '../src/generated/practice-citations.js';
import type { PracticeCitation } from '../src/generated/practice-citations.js';
import type { Finding, Game, GameOption, GapGuesser, Lesson } from '../src/lessons/lesson.js';

const citation = (
    claimId: string,
    grade: PracticeCitation['grade'],
    claim = `Claim ${claimId} is 12.5 percent`,
    area = 'a',
    role: PracticeCitation['role'] = 'key',
): PracticeCitation => ({ area, claimId, claim, grade, boundary: '', role, sources: [] });

const citations = {
    'Stem one?': [citation('a-1', 'strong'), citation('a-2', 'moderate')],
    'Stem two?': [citation('a-3', 'folklore', 'Claim a-3 is folklore', 'a', 'distractor')],
    'Stem three?': [citation('a-4', 'retired'), citation('b-1', 'strong', 'Claim b-1', 'b')],
};

// 40 words, so a paragraph of 3 sentences is 120 words.
const sentence = `${'word '.repeat(39)}end.`;
const paragraph = [sentence, sentence, sentence].join(' ');

const gameRounds = [1, 2, 3].map(n => ({ task: 't', options: [{ text: 'A', value: n }, { text: 'B', value: n + 10 }] as [GameOption, GameOption] }));

const finding: Finding = { heading: 'F', text: paragraph, claimId: 'a-1', check: { statement: 'S', verdict: 'True' }, badge: 'B' };

// A game lesson in the build order with the core and two picked games, the roulette and ship it. QUIZ-607, QUIZ-620, QUIZ-725.
// Five paragraphs of 120 words and two apply steps of 2 words: 604 words.
const valid: Lesson = {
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
        expect(lessonProblems([valid], citations)).toEqual([]);
    });

    it('reports an unknown claim', () => {
        expect(lessonProblems([{ ...valid, claimIds: [...valid.claimIds, 'zz-9'] }], citations))
            .toEqual(['valid: unknown claim zz-9']);
    });

    it('reports a used claim that is not in claimIds', () => {
        expect(lessonProblems([{ ...valid, apply: [{ text: 'Do it.', claimId: 'a-4', headline: 'H' }, takeaway] }], citations))
            .toEqual(['valid: a-4 is used but not in claimIds']);
    });

    it('reports a myth that is not folklore', () => {
        expect(lessonProblems([{ ...valid, claimIds: ['a-1', 'a-2'], myth: { claimId: 'a-2', heading: 'M', text: paragraph } }], citations))
            .toEqual(['valid: myth a-2 is not folklore']);
    });

    it('reports a folklore claim that is not the myth', () => {
        const order = ['idea', 'game', 'show', 'findings', 'apply', 'shipIt', 'close', 'sources'] satisfies Lesson['order'];

        expect(lessonProblems([{ ...valid, myth: undefined, order }], citations))
            .toEqual(['valid: folklore claim a-3 is not the myth']);
    });

    it('reports a retired claim', () => {
        expect(lessonProblems([{ ...valid, claimIds: [...valid.claimIds, 'a-4'] }], citations))
            .toEqual(['valid: claim a-4 is retired']);
    });

    it('reports a bars value missing from the claim text', () => {
        const bars = { kind: 'bars' as const, claimId: 'a-1', unit: 'percent', bars: [{ label: 'A', value: 99 }] };

        expect(lessonProblems([{ ...valid, show: { ...valid.show, graphic: bars } }], citations))
            .toEqual(['valid: bars value 99 is not in the text of a-1']);
    });

    it('reports a question stem in the text', () => {
        expect(lessonProblems([{ ...valid, idea: `${paragraph} Ask Stem one? now.` }], citations))
            .toEqual(['valid: text contains the question stem "Stem one?"']);
    });

    it('reports more than 900 words, counting the apply steps', () => {
        const longStep = { text: `${'word '.repeat(300)}end.`, claimId: 'a-2', headline: 'H' };
        expect(lessonProblems([{ ...valid, apply: [longStep, takeaway] }], citations))
            .toEqual(['valid: 903 words, over 900']);
    });

    const withBossFight = { ...valid, close: undefined, bossFight: { notCovered: 'Not this.' } };

    it('reports a lesson with both a close and a boss fight, and one with neither', () => {
        expect(lessonProblems([{ ...valid, bossFight: { notCovered: 'Not this.' } }], citations))
            .toEqual(['valid: needs exactly one of close and bossFight']);
        expect(lessonProblems([{ ...valid, close: undefined }], citations))
            .toEqual(['valid: needs exactly one of close and bossFight']);
    });

    it('reports a boss fight that links to an unknown lesson', () => {
        expect(lessonProblems([{ ...withBossFight, bossFight: { notCovered: 'Not this.', seeLessonId: 'ghost' } }], citations))
            .toEqual(['valid: unknown lesson ghost']);
    });

    it('reports a paragraph of 1 sentence, with its first words', () => {
        expect(lessonProblems([{ ...valid, findings: [{ ...finding, text: 'Just one sentence here.' }] }], citations))
            .toEqual(['valid: 1 sentences, outside 3 to 5, in "Just one sentence here."']);
    });

    it('reports a paragraph of 2 sentences', () => {
        expect(lessonProblems([{ ...valid, close: 'One short reason. Then another.' }], citations))
            .toEqual(['valid: 2 sentences, outside 3 to 5, in "One short reason. Then another."']);
    });

    it('reports a paragraph of 7 sentences, cut to its first six words', () => {
        expect(lessonProblems([{ ...valid, applyIntro: 'A. B. C. D. E. F. G.' }], citations))
            .toEqual(['valid: 7 sentences, outside 3 to 5, in "A. B. C. D. E. F."']);
    });

    it('reports an apply step of more than one sentence', () => {
        expect(lessonProblems([{ ...valid, apply: [{ text: 'Do it. Then check it.', claimId: 'a-2', headline: 'H' }, takeaway] }], citations))
            .toEqual(['valid: apply step "Do it. Then check it." has 2 sentences']);
    });

    it('does not hold a one-sentence apply step to the paragraph rule', () => {
        expect(lessonProblems([{ ...valid, apply: [{ text: 'Do it.' }, { text: 'Do it again.' }] }], citations))
            .toEqual([]);
    });

    it('reports a claim of the area that is in two lessons', () => {
        expect(lessonProblems([valid, { ...valid, id: 'second' }], citations))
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

        expect(lessonProblems([{ ...valid, order: [...order] }], citations)).toEqual([]);
    });

    it('reports a page that the lesson does not have, and a page that the order leaves out', () => {
        const order = ['idea', 'gapGuesser', 'game', 'findings', 'myth', 'show', 'apply', 'close', 'sources'] as const;

        expect(lessonProblems([{ ...valid, order: [...order] }], citations))
            .toEqual(['valid: order names gapGuesser, which the lesson does not have', 'valid: order leaves out shipIt']);
    });

    it('reports a page that the order names twice', () => {
        const order = ['idea', 'game', 'show', 'findings', 'myth', 'apply', 'shipIt', 'close', 'sources', 'idea'] as const;

        expect(lessonProblems([{ ...valid, order: [...order] }], citations)).toEqual(['valid: order names idea twice']);
    });
});

// QUIZ-726.
describe('lessonProblems findings', () => {
    // A finding that carries the myth takes the place of the myth page.
    const mythOnFinding = ['idea', 'game', 'findings', 'show', 'apply', 'shipIt', 'close', 'sources'] satisfies Lesson['order'];
    const withFindings = (findings: Lesson['findings'], order: Lesson['order'] = valid.order) => ({ ...valid, findings, order });

    it('accepts one page for each finding', () => {
        const problems = lessonProblems([withFindings([finding, { ...finding, claimId: 'a-2' }])], citations);
        expect(problems).toEqual([]);
    });

    it('applies the sentence rule and the claim check of a why paragraph to a finding', () => {
        const problems = lessonProblems([withFindings([{ ...finding, text: sentence, claimId: 'a-4' }])], citations);
        expect(problems)
            .toEqual(['valid: a-4 is used but not in claimIds', `valid: 1 sentences, outside 3 to 5, in "word word word word word word"`]);
    });

    it('reports a long statement and a long badge on a finding', () => {
        const long = 'one two three four five six seven eight nine';

        const problems = lessonProblems([withFindings([{ ...finding, check: { statement: `${long} ${long} ${long}`, verdict: 'True' }, badge: long }])], citations);
        expect(problems)
            .toEqual(['valid: statement "one two three four five six" has 27 words', 'valid: badge label "one two three four five six" has 9 words']);
    });

    it('reports a finding that shows a myth the lesson does not have', () => {
        const lesson = { ...withFindings([{ ...finding, withMyth: true }], mythOnFinding), claimIds: ['a-1', 'a-2'], myth: undefined };

        expect(lessonProblems([lesson], citations)).toEqual(['valid: a finding shows a myth that the lesson does not have']);
    });

    // QUIZ-730. The lesson with one finding has 604 words, and an aside of 8 sentences adds 320.
    it('counts the words of an aside toward the limit', () => {
        const asideText = Array.from({ length: 8 }, () => sentence).join(' ');
        const aside = { heading: 'A', text: asideText };

        const problems = lessonProblems([withFindings([{ ...finding, aside }])], citations);
        expect(problems.slice(0, 1)).toEqual(['valid: 924 words, over 900']);
    });

    it('reports an aside of more than 5 sentences', () => {
        const asideText = Array.from({ length: 6 }, () => 'Short.').join(' ');
        const aside = { heading: 'A', text: asideText };

        const problems = lessonProblems([withFindings([{ ...finding, aside }])], citations);
        expect(problems).toEqual(['valid: aside "Short. Short. Short. Short. Short. Short." has 6 sentences, over 5']);
    });

    it('takes the findings and a myth on a finding as pages of the order', () => {
        const problems = lessonProblems([withFindings([{ ...finding, withMyth: true }], mythOnFinding)], citations);
        expect(problems).toEqual([]);
    });
});

// QUIZ-727.
describe('lessonProblems with no apply page', () => {
    it('takes the ship-it answer as the takeaway of a lesson with no apply page', () => {
        const order = ['idea', 'game', 'show', 'findings', 'myth', 'shipIt', 'close', 'sources'] satisfies Lesson['order'];

        expect(lessonProblems([{ ...valid, apply: undefined, applyIntro: undefined, order }], citations)).toEqual([]);
    });

    it('reports apply steps with no paragraph above them', () => {
        expect(lessonProblems([{ ...valid, applyIntro: undefined }], citations)).toEqual(['valid: needs both or neither of apply and applyIntro']);
    });
});

// QUIZ-729.
const table = (claimIds: string[]) => ({ ...valid, show: { ...valid.show, graphic: { kind: 'table' as const, columns: ['x'], rows: [['y'], ['z']], claimIds } } });

describe('lessonProblems table row claims', () => {
    it('accepts one claim of the lesson for each row', () => {
        const problems = lessonProblems([table(['a-1', 'a-2'])], citations);
        expect(problems).toEqual([]);
    });

    it('reports a row claim count that is not the row count, and a claim that is not in claimIds', () => {
        const problems = lessonProblems([table(['a-4'])], citations);
        expect(problems)
            .toEqual(['valid: a-4 is used but not in claimIds', 'valid: table has 1 row claims for 2 rows']);
    });
});

const lineup = (cards: { label: string; bin: number; result: string }[]) =>
    ({ ...valid, show: { ...valid.show, graphic: { kind: 'lineup' as const, prompt: 'Sort.', bins: ['Up', 'Down'], cards } } });

describe('lessonProblems lineup', () => {
    it('accepts a lineup whose cards fill every bin', () => {
        const problems = lessonProblems([lineup([{ label: 'A', bin: 0, result: 'r' }, { label: 'B', bin: 1, result: 'r' }])], citations);
        expect(problems).toEqual([]);
    });

    it('reports a card with no such bin, and a bin with no card', () => {
        const problems = lessonProblems([lineup([{ label: 'A', bin: 0, result: 'r' }, { label: 'B', bin: 2, result: 'r' }])], citations);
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
        const problems = lessonProblems([twoGraded('Short', 'Short')], citations);
        expect(problems).toEqual([]);
    });

    it('reports a headline of more than 10 words', () => {
        const problems = lessonProblems([twoGraded('one two three four five six seven eight nine ten eleven', 'Short')], citations);
        expect(problems)
            .toEqual(['valid: headline "one two three four five six" has 11 words']);
    });

    it('reports a lesson where only some graded steps have a headline', () => {
        const problems = lessonProblems([twoGraded('Short')], citations);
        expect(problems)
            .toEqual(['valid: game lesson has graded apply steps without headlines']);
    });
});

const round = (a: number, b: number) => ({ task: 't', options: [{ text: 'A', value: a }, { text: 'B', value: b }] as [GameOption, GameOption] });

describe('lessonProblems game', () => {    const game: Game = { heading: 'G', question: 'Q', unit: '%', finding: 'F', claimId: 'a-1', illustrative: true, rounds: [round(1, 2), round(3, 4), round(5, 6)] };

    it('accepts a valid game', () => {
        expect(lessonProblems([{ ...valid, game }], citations)).toEqual([]);
    });

    it('reports a game claim that is not in claimIds', () => {
        expect(lessonProblems([{ ...valid, game: { ...game, claimId: 'a-4' } }], citations))
            .toEqual(['valid: a-4 is used but not in claimIds']);
    });

    it('reports a round count that is not 3, and a tied round', () => {
        const rounds = [round(1, 2), round(7, 7)];
        expect(lessonProblems([{ ...valid, game: { ...game, rounds } }], citations))
            .toEqual(['valid: game has 2 rounds, not 3', 'valid: game round 2 is a tie']);
    });

    it('reports a sourced value missing from the claim text, and accepts one in it', () => {
        const sourced = { ...game, illustrative: false, rounds: [round(12.5, 99), round(12.5, 12), round(12.5, 5)] };
        expect(lessonProblems([{ ...valid, game: sourced }], citations))
            .toEqual(['valid: game value 99 is not in the text of a-1']);
    });
});

describe('lessonProblems gap guesser', () => {
    const round = { question: 'Q', min: 0, max: 50, low: 12.5, high: 12.5, unit: '%', claimId: 'a-1', reveal: 'R' };
    const guesser = (changes: Partial<typeof round>): GapGuesser => ({ heading: 'G', rounds: [{ ...round, ...changes }] });
    const order = ['idea', 'game', 'show', 'gapGuesser', 'findings', 'myth', 'apply', 'shipIt', 'close', 'sources'] satisfies Lesson['order'];

    it('accepts an answer in the slider and in the claim text', () => {
        const gapGuesser = guesser({});
        expect(lessonProblems([{ ...valid, order, gapGuesser }], citations)).toEqual([]);
    });

    it('reports a round claim that is not in claimIds', () => {
        const gapGuesser = guesser({ claimId: 'b-1' });
        expect(lessonProblems([{ ...valid, order, gapGuesser }], citations))
            .toEqual(['valid: b-1 is used but not in claimIds', 'valid: gap guesser round 1: value 12.5 is not in the text of b-1']);
    });

    it('reports a low above its high, and an answer value missing from the claim text', () => {
        const gapGuesser = guesser({ low: 30 });
        expect(lessonProblems([{ ...valid, order, gapGuesser }], citations)).toEqual([
            'valid: gap guesser round 1 has a low above its high',
            'valid: gap guesser round 1: value 30 is not in the text of a-1',
        ]);
    });

    it('reports an answer outside the slider', () => {
        const gapGuesser = guesser({ max: 10 });
        expect(lessonProblems([{ ...valid, order, gapGuesser }], citations))
            .toEqual(['valid: gap guesser round 1 has an answer outside the slider']);
    });

    it('accepts a value that the claim text writes with a thousands comma', () => {
        const commaCitations = { ...citations, 'Stem one?': [citation('a-1', 'strong', 'Claim a-1 is 2,500 tokens'), citation('a-2', 'moderate')] };
        const gapGuesser = guesser({ max: 3000, low: 2500, high: 2500 });
        expect(lessonProblems([{ ...valid, order, gapGuesser }], commaCitations)).toEqual([]);
    });
});

describe('lessonProblems detective', () => {
    const detective = {
        heading: 'D', case: 'C', solution: 'S', illustrative: true, suspects: ['A', 'B'], culprit: 1,
        clues: [{ label: 'L', text: 'T', claimId: 'a-1' }, { label: 'M', text: 'U' }],
    };
    const order = ['idea', 'game', 'show', 'findings', 'detective', 'myth', 'apply', 'shipIt', 'close', 'sources'] satisfies Lesson['order'];

    it('accepts a case whose culprit is a suspect', () => {
        expect(lessonProblems([{ ...valid, order, detective }], citations)).toEqual([]);
    });

    it('reports a clue claim that is not in claimIds, and a culprit with no such suspect', () => {
        const clues = [{ label: 'L', text: 'T', claimId: 'b-1' }];
        expect(lessonProblems([{ ...valid, order, detective: { ...detective, clues, culprit: 2 } }], citations))
            .toEqual(['valid: b-1 is used but not in claimIds', 'valid: detective culprit 2 is not a suspect']);
    });
});

describe('lessonProblems ship it', () => {
    const shipIt = { heading: 'S', scenario: 'X', options: [{ text: 'A', claimId: 'a-1', feedback: 'F' }, { text: 'B', feedback: 'G' }] };

    it('accepts a game with one option that has no claim', () => {
        expect(lessonProblems([{ ...valid, shipIt }], citations)).toEqual([]);
    });

    it('reports a refuting claim that is not in claimIds, and a game with no answer', () => {
        const options = [{ text: 'A', claimId: 'b-1', feedback: 'F' }];
        expect(lessonProblems([{ ...valid, shipIt: { ...shipIt, options } }], citations))
            .toEqual(['valid: b-1 is used but not in claimIds', 'valid: ship it has 0 options with no claim, not 1']);
    });

    it('reports a game with two options that have no claim', () => {
        const options = [{ text: 'A', feedback: 'F' }, { text: 'B', feedback: 'G' }];
        expect(lessonProblems([{ ...valid, shipIt: { ...shipIt, options } }], citations))
            .toEqual(['valid: ship it has 2 options with no claim, not 1']);
    });
});

describe('lessonProblems game lesson', () => {
    it('accepts a game lesson far below the word floor', () => {
        const problems = lessonProblems([{ ...valid, idea: 'Short.', findings: [{ ...finding, text: 'Short.' }], myth: undefined, applyIntro: 'Short.', close: 'Short.' }], citations);
        const wordProblems = problems.filter(problem => problem.includes('words'));
        expect(wordProblems).toEqual([]);
    });

    it('reports a graded apply step with no headline, and no takeaway step', () => {
        const bare = { ...valid, apply: [{ text: 'Do it.', claimId: 'a-2' }] };
        expect(lessonProblems([bare], citations)).toEqual([
            'valid: game lesson has graded apply steps without headlines',
            'valid: game lesson has no takeaway step',
        ]);
    });

    it('reports a game lesson with one picked game', () => {
        const order = ['idea', 'game', 'show', 'findings', 'myth', 'apply', 'close', 'sources'] satisfies Lesson['order'];

        expect(lessonProblems([{ ...valid, shipIt: undefined, order }], citations))
            .toEqual(['valid: game lesson has 1 picked games, not 2 or more']);
    });
});

describe('sentenceCount', () => {
    it('ends a sentence at a period, a question mark or an exclamation mark before a space', () => {
        expect(sentenceCount('It rose. Did it hold? It held!')).toBe(3);
    });

    it('keeps a decimal number and a version number whole', () => {
        expect(sentenceCount('It went from 13.62 to 43.13 percent. Llama-3.1-8B gained too.')).toBe(2);
    });

    it('does not end a sentence after et al.', () => {
        expect(sentenceCount('Smith et al. found it. It held.')).toBe(2);
    });

    it('ends a sentence after a closing quote', () => {
        expect(sentenceCount('She said "stop." Then it ended.')).toBe(2);
    });

    it('counts trailing text with no end mark as a sentence', () => {
        expect(sentenceCount('One. Two')).toBe(2);
    });
});

describe('claimsWithoutLesson', () => {
    it('lists strong and moderate keyed claims of the area that no lesson holds', () => {
        const lesson = { ...valid, claimIds: ['a-2'], myth: undefined, apply: [] };

        expect(claimsWithoutLesson([lesson], citations, 'a')).toEqual(['a-1']);
    });

    it('leaves out folklore, retired and other areas', () => {
        expect(claimsWithoutLesson([], citations, 'a')).toEqual(['a-1', 'a-2']);
    });
});

describe('the shipped lessons', () => {
    it('have no problems', () => {
        expect(lessonProblems(allLessons, citationsByStem)).toEqual([]);
    });
});

const groupsOf = (...lessonIds: string[][]) => {
    const groups = lessonIds.map((ids, index) => ({ title: `G${index}`, lessonIds: ids }));
    return { [valid.area]: groups };
};

describe('lessonProblems groups', () => {
    it('reports a lesson in no group, a lesson in two, and an unknown id', () => {
        const other = { ...valid, id: 'other' };

        const problems = lessonProblems([valid, other], citations, groupsOf([valid.id, 'ghost'], [valid.id]));
        const groupProblems = problems.filter(p => p.includes('group'));
        expect(groupProblems)
            .toEqual([`other: in no ${valid.area} group`, `${valid.id}: in two ${valid.area} groups`, `${valid.area} groups: unknown lesson ghost`]);
    });

    it('skips the groups of an area with no lesson in the list', () => {
        expect(lessonProblems([valid], citations, { elsewhere: [{ title: 'G', lessonIds: ['ghost'] }] })).toEqual([]);
    });
});
