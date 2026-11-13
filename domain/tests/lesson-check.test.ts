import { describe, it, expect } from 'vitest';
import { claimsWithoutLesson, lessonProblems, oldFormatProblems, sentenceCount } from '../src/lessons/lesson-check.js';
import { allLessons } from '../src/lessons/index.js';
import { citationsByStem } from '../src/generated/practice-citations.js';
import type { PracticeCitation } from '../src/generated/practice-citations.js';
import type { Game, GameOption, GapGuesser, Lesson, TruthCheck } from '../src/lessons/lesson.js';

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

// A game lesson with the core and two picked games, the roulette and ship it. QUIZ-607, QUIZ-620.
// Five paragraphs of 120 words and two apply steps of 2 words: 604 words.
const valid: Lesson = {
    id: 'valid',
    area: 'a',
    title: 'Valid',
    claimIds: ['a-1', 'a-2', 'a-3'],
    headings: { idea: 'I', show: 'S', why: 'W', evidence: 'E', apply: 'A', close: 'C' },
    idea: paragraph,
    show: { illustrative: true, alt: 'alt', graphic: { kind: 'table', columns: ['x'], rows: [['y']] } },
    why: [paragraph],
    truthCheck: [{ statement: 'S', verdict: 'True' }],
    evidence: [],
    evidenceBadges: [{ claimId: 'a-1', label: 'L' }],
    myth: { claimId: 'a-3', heading: 'M', text: paragraph },
    game: { heading: 'G', question: 'Q', unit: '%', finding: 'F', claimId: 'a-1', illustrative: true, rounds: gameRounds },
    applyIntro: paragraph,
    apply: [{ text: 'Do it.', claimId: 'a-2', headline: 'H' }, { text: 'Then decide.' }],
    shipIt: { heading: 'S', scenario: 'X', options: [{ text: 'A', claimId: 'a-1', feedback: 'F' }, { text: 'B', feedback: 'G' }] },
    close: paragraph,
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
        expect(lessonProblems([{ ...valid, myth: undefined }], citations))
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
        expect(lessonProblems([{ ...valid, why: ['Just one sentence here.'] }], citations))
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

describe('lessonProblems evidence badges', () => {
    const withBadges = (badges: { claimId: string; label: string }[]) => ({ ...valid, evidence: [], evidenceBadges: badges });

    it('accepts short badges on claims of the lesson', () => {
        expect(lessonProblems([withBadges([{ claimId: 'a-1', label: 'Short label' }])], citations)).toEqual([]);
    });

    it('reports a badge claim that is not in claimIds', () => {
        expect(lessonProblems([withBadges([{ claimId: 'a-4', label: 'Short' }])], citations))
            .toEqual(['valid: a-4 is used but not in claimIds']);
    });

    it('reports a label of more than 8 words', () => {
        expect(lessonProblems([withBadges([{ claimId: 'a-1', label: 'one two three four five six seven eight nine' }])], citations))
            .toEqual(['valid: badge label "one two three four five six" has 9 words']);
    });

    it('reports badges next to evidence paragraphs', () => {
        expect(lessonProblems([{ ...valid, evidence: [{ text: paragraph }] }], citations))
            .toEqual(['valid: has both evidence badges and evidence paragraphs']);
    });
});

// QUIZ-725.
describe('lessonProblems order', () => {
    it('accepts an order that names each page of the lesson once', () => {
        const order = ['idea', 'game', 'why', 'myth', 'show', 'evidence', 'apply', 'shipIt', 'close', 'sources'] as const;

        expect(lessonProblems([{ ...valid, order: [...order] }], citations)).toEqual([]);
    });

    it('reports a page that the lesson does not have, and a page that the order leaves out', () => {
        const order = ['idea', 'gapGuesser', 'game', 'why', 'myth', 'show', 'evidence', 'apply', 'close', 'sources'] as const;

        expect(lessonProblems([{ ...valid, order: [...order] }], citations))
            .toEqual(['valid: order names gapGuesser, which the lesson does not have', 'valid: order leaves out shipIt']);
    });

    it('reports a page that the order names twice', () => {
        const order = ['idea', 'game', 'show', 'why', 'evidence', 'myth', 'apply', 'shipIt', 'close', 'sources', 'idea'] as const;

        expect(lessonProblems([{ ...valid, order: [...order] }], citations)).toEqual(['valid: order names idea twice']);
    });
});

// QUIZ-726.
describe('lessonProblems findings', () => {
    const finding = { heading: 'F', text: paragraph, claimId: 'a-1', check: { statement: 'S', verdict: 'True' as const }, badge: 'B' };
    const withFindings = (findings: Lesson['findings'], order?: Lesson['order']) =>
        ({ ...valid, why: [], truthCheck: undefined, evidenceBadges: undefined, findings, order });

    it('accepts findings in place of the why paragraphs, the truth check and the badges', () => {
        expect(lessonProblems([withFindings([finding, { ...finding, claimId: 'a-2', withMyth: true }])], citations)).toEqual([]);
    });

    it('reports findings next to why paragraphs', () => {
        expect(lessonProblems([{ ...withFindings([finding]), why: [paragraph] }], citations))
            .toEqual(['valid: has both findings and why, truth check or evidence badges']);
    });

    it('applies the sentence rule and the claim check of a why paragraph to a finding', () => {
        expect(lessonProblems([withFindings([{ ...finding, text: sentence, claimId: 'a-4' }])], citations))
            .toEqual(['valid: a-4 is used but not in claimIds', `valid: 1 sentences, outside 3 to 5, in "word word word word word word"`]);
    });

    it('reports a long statement and a long badge on a finding', () => {
        const long = 'one two three four five six seven eight nine';

        expect(lessonProblems([withFindings([{ ...finding, check: { statement: `${long} ${long} ${long}`, verdict: 'True' }, badge: long }])], citations))
            .toEqual(['valid: statement "one two three four five six" has 27 words', 'valid: badge label "one two three four five six" has 9 words']);
    });

    it('reports a finding that shows a myth the lesson does not have', () => {
        const lesson = { ...withFindings([{ ...finding, withMyth: true }]), claimIds: ['a-1', 'a-2'], myth: undefined };

        expect(lessonProblems([lesson], citations)).toEqual(['valid: a finding shows a myth that the lesson does not have']);
    });

    // QUIZ-730. The lesson with one finding has 604 words, and an aside of 8 sentences adds 320.
    it('counts the words of an aside toward the limit', () => {
        const aside = { heading: 'A', text: Array(8).fill(sentence).join(' ') };

        expect(lessonProblems([withFindings([{ ...finding, aside }])], citations).slice(0, 1)).toEqual(['valid: 924 words, over 900']);
    });

    it('reports an aside of more than 5 sentences', () => {
        const aside = { heading: 'A', text: Array(6).fill('Short.').join(' ') };

        expect(lessonProblems([withFindings([{ ...finding, aside }])], citations)).toEqual(['valid: aside "Short. Short. Short. Short. Short. Short." has 6 sentences, over 5']);
    });

    it('takes the findings and a myth on a finding as pages of the order', () => {
        const order = ['idea', 'game', 'findings', 'show', 'apply', 'shipIt', 'close', 'sources'] as const;

        expect(lessonProblems([withFindings([{ ...finding, withMyth: true }], [...order])], citations)).toEqual([]);
    });
});

// QUIZ-727.
describe('lessonProblems with no apply page', () => {
    it('takes the ship-it answer as the takeaway of a lesson with no apply page', () => {
        expect(lessonProblems([{ ...valid, apply: undefined, applyIntro: undefined }], citations)).toEqual([]);
    });

    it('reports apply steps with no paragraph above them', () => {
        expect(lessonProblems([{ ...valid, applyIntro: undefined }], citations)).toEqual(['valid: needs both or neither of apply and applyIntro']);
    });
});

// QUIZ-729.
describe('lessonProblems table row claims', () => {
    const table = (claimIds: string[]) => ({ ...valid, show: { ...valid.show, graphic: { kind: 'table' as const, columns: ['x'], rows: [['y'], ['z']], claimIds } } });

    it('accepts one claim of the lesson for each row', () => {
        expect(lessonProblems([table(['a-1', 'a-2'])], citations)).toEqual([]);
    });

    it('reports a row claim count that is not the row count, and a claim that is not in claimIds', () => {
        expect(lessonProblems([table(['a-4'])], citations))
            .toEqual(['valid: a-4 is used but not in claimIds', 'valid: table has 1 row claims for 2 rows']);
    });
});

describe('lessonProblems lineup', () => {
    const lineup = (cards: { label: string; bin: number; result: string }[]) =>
        ({ ...valid, show: { ...valid.show, graphic: { kind: 'lineup' as const, prompt: 'Sort.', bins: ['Up', 'Down'], cards } } });

    it('accepts a lineup whose cards fill every bin', () => {
        expect(lessonProblems([lineup([{ label: 'A', bin: 0, result: 'r' }, { label: 'B', bin: 1, result: 'r' }])], citations)).toEqual([]);
    });

    it('reports a card with no such bin, and a bin with no card', () => {
        expect(lessonProblems([lineup([{ label: 'A', bin: 0, result: 'r' }, { label: 'B', bin: 2, result: 'r' }])], citations)).toEqual([
            'valid: lineup card "B" names bin 2, which does not exist',
            'valid: lineup bin "Down" has no card',
        ]);
    });
});

describe('lessonProblems apply headlines', () => {
    const twoGraded = (first?: string, second?: string) => ({
        ...valid,
        apply: [{ text: 'Do it.', claimId: 'a-2', headline: first }, { text: 'Do that.', claimId: 'a-1', headline: second }, { text: 'Try it.' }],
    });

    it('accepts headlines on every graded step and none on the ungraded one', () => {
        expect(lessonProblems([twoGraded('Short', 'Short')], citations)).toEqual([]);
    });

    it('reports a headline of more than 10 words', () => {
        expect(lessonProblems([twoGraded('one two three four five six seven eight nine ten eleven', 'Short')], citations))
            .toEqual(['valid: headline "one two three four five six" has 11 words']);
    });

    it('reports a lesson where only some graded steps have a headline', () => {
        expect(lessonProblems([twoGraded('Short')], citations))
            .toEqual(['valid: game lesson has graded apply steps without headlines']);
    });
});

describe('lessonProblems truth check', () => {
    const check = (statement: string): TruthCheck => ({ statement, verdict: 'Partly' });

    it('accepts one short statement for each why paragraph', () => {
        expect(lessonProblems([{ ...valid, truthCheck: [check('A model is stable.')] }], citations)).toEqual([]);
    });

    it('reports a statement count that is not the why paragraph count', () => {
        expect(lessonProblems([{ ...valid, truthCheck: [check('One.'), check('Two.')] }], citations))
            .toEqual(['valid: 2 truth check statements for 1 why paragraphs']);
    });

    it('reports a statement of more than 20 words', () => {
        const long = `${'word '.repeat(20)}end.`;
        expect(lessonProblems([{ ...valid, truthCheck: [check(long)] }], citations))
            .toEqual(['valid: statement "word word word word word word" has 21 words']);
    });
});

describe('lessonProblems game', () => {
    const round = (a: number, b: number) => ({ task: 't', options: [{ text: 'A', value: a }, { text: 'B', value: b }] as [GameOption, GameOption] });
    const game: Game = { heading: 'G', question: 'Q', unit: '%', finding: 'F', claimId: 'a-1', illustrative: true, rounds: [round(1, 2), round(3, 4), round(5, 6)] };

    it('accepts a valid game', () => {
        expect(lessonProblems([{ ...valid, game }], citations)).toEqual([]);
    });

    it('reports a game claim that is not in claimIds', () => {
        expect(lessonProblems([{ ...valid, game: { ...game, claimId: 'a-4' } }], citations))
            .toEqual(['valid: a-4 is used but not in claimIds']);
    });

    it('reports a round count that is not 3, and a tied round', () => {
        expect(lessonProblems([{ ...valid, game: { ...game, rounds: [round(1, 2), round(7, 7)] } }], citations))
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

    it('accepts an answer in the slider and in the claim text', () => {
        expect(lessonProblems([{ ...valid, gapGuesser: guesser({}) }], citations)).toEqual([]);
    });

    it('reports a round claim that is not in claimIds', () => {
        expect(lessonProblems([{ ...valid, gapGuesser: guesser({ claimId: 'b-1' }) }], citations))
            .toEqual(['valid: b-1 is used but not in claimIds', 'valid: gap guesser round 1: value 12.5 is not in the text of b-1']);
    });

    it('reports a low above its high, and an answer value missing from the claim text', () => {
        expect(lessonProblems([{ ...valid, gapGuesser: guesser({ low: 30 }) }], citations)).toEqual([
            'valid: gap guesser round 1 has a low above its high',
            'valid: gap guesser round 1: value 30 is not in the text of a-1',
        ]);
    });

    it('reports an answer outside the slider', () => {
        expect(lessonProblems([{ ...valid, gapGuesser: guesser({ max: 10 }) }], citations))
            .toEqual(['valid: gap guesser round 1 has an answer outside the slider']);
    });
});

describe('lessonProblems detective', () => {
    const detective = {
        heading: 'D', case: 'C', solution: 'S', illustrative: true, suspects: ['A', 'B'], culprit: 1,
        clues: [{ label: 'L', text: 'T', claimId: 'a-1' }, { label: 'M', text: 'U' }],
    };

    it('accepts a case whose culprit is a suspect', () => {
        expect(lessonProblems([{ ...valid, detective }], citations)).toEqual([]);
    });

    it('reports a clue claim that is not in claimIds, and a culprit with no such suspect', () => {
        const clues = [{ label: 'L', text: 'T', claimId: 'b-1' }];
        expect(lessonProblems([{ ...valid, detective: { ...detective, clues, culprit: 2 } }], citations))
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
        expect(lessonProblems([{ ...valid, idea: 'Short.', why: ['Short.'], myth: undefined, applyIntro: 'Short.', close: 'Short.' }], citations)
            .filter(problem => problem.includes('words'))).toEqual([]);
    });

    it('reports each missing core part', () => {
        const bare = { ...valid, truthCheck: undefined, evidenceBadges: undefined, apply: [{ text: 'Do it.', claimId: 'a-2' }] };
        expect(lessonProblems([bare], citations)).toEqual([
            'valid: game lesson has no truth check',
            'valid: game lesson has no evidence badges',
            'valid: game lesson has graded apply steps without headlines',
            'valid: game lesson has no takeaway step',
        ]);
    });

    it('reports a game lesson with one picked game', () => {
        expect(lessonProblems([{ ...valid, shipIt: undefined }], citations))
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
        const lesson = { ...valid, claimIds: ['a-2'], myth: undefined, apply: [], evidence: [] };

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

describe('lessonProblems groups', () => {
    const groupsOf = (...lessonIds: string[][]) => ({ [valid.area]: lessonIds.map((ids, i) => ({ title: `G${i}`, lessonIds: ids })) });

    it('reports a lesson in no group, a lesson in two, and an unknown id', () => {
        const other = { ...valid, id: 'other' };

        expect(lessonProblems([valid, other], citations, groupsOf([valid.id, 'ghost'], [valid.id])).filter(p => p.includes('group')))
            .toEqual([`other: in no ${valid.area} group`, `${valid.id}: in two ${valid.area} groups`, `${valid.area} groups: unknown lesson ghost`]);
    });

    it('skips the groups of an area with no lesson in the list', () => {
        expect(lessonProblems([valid], citations, { elsewhere: [{ title: 'G', lessonIds: ['ghost'] }] })).toEqual([]);
    });
});

describe('oldFormatProblems', () => {
    const byBuild: Lesson = { ...valid, id: 'by-build', findings: [], order: ['idea'] };

    it('reports a new lesson in the old format', () => {
        expect(oldFormatProblems([valid], [])).toEqual(['valid: not in the build order. See "Write every lesson in the build order" in writing-a-lesson']);
    });

    it('reports a listed lesson that is in the build order', () => {
        expect(oldFormatProblems([byBuild], ['by-build'])).toEqual(['by-build: is in the build order, so delete it from OLD_FORMAT_LESSON_IDS']);
    });

    it('passes a listed old lesson and a new lesson in the build order', () => {
        expect(oldFormatProblems([valid, byBuild], ['valid'])).toEqual([]);
    });

    it('passes the shipped lessons against the shipped list', () => {
        expect(oldFormatProblems(allLessons)).toEqual([]);
    });
});
