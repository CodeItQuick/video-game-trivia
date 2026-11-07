import { describe, it, expect } from 'vitest';
import { claimsWithoutLesson, lessonProblems } from '../src/lessons/lesson-check.js';
import { allLessons } from '../src/lessons/index.js';
import { citationsByStem } from '../src/generated/practice-citations.js';
import type { PracticeCitation } from '../src/generated/practice-citations.js';
import type { Lesson } from '../src/lessons/lesson.js';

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

const valid: Lesson = {
    id: 'valid',
    area: 'a',
    title: 'Valid',
    claimIds: ['a-1', 'a-2', 'a-3'],
    idea: 'One idea.',
    show: { illustrative: true, alt: 'alt', graphic: { kind: 'table', columns: ['x'], rows: [['y']] } },
    why: ['One reason.'],
    evidence: [{
        text: 'Evidence.',
        graphic: { kind: 'bars', claimId: 'a-1', unit: 'percent', bars: [{ label: 'A', value: 12.5 }] },
    }],
    myth: { claimId: 'a-3', text: 'A myth.' },
    apply: [{ text: 'Do it.', claimId: 'a-2' }],
};

describe('lessonProblems', () => {
    it('accepts a valid lesson', () => {
        expect(lessonProblems([valid], citations)).toEqual([]);
    });

    it('reports an unknown claim', () => {
        expect(lessonProblems([{ ...valid, claimIds: [...valid.claimIds, 'zz-9'] }], citations))
            .toEqual(['valid: unknown claim zz-9']);
    });

    it('reports a used claim that is not in claimIds', () => {
        expect(lessonProblems([{ ...valid, apply: [{ text: 'Do it.', claimId: 'a-4' }] }], citations))
            .toEqual(['valid: a-4 is used but not in claimIds']);
    });

    it('reports a myth that is not folklore', () => {
        expect(lessonProblems([{ ...valid, claimIds: ['a-1', 'a-2'], myth: { claimId: 'a-2', text: 'M.' } }], citations))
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

        expect(lessonProblems([{ ...valid, evidence: [{ text: 'E.', graphic: bars }] }], citations))
            .toEqual(['valid: bars value 99 is not in the text of a-1']);
    });

    it('reports a question stem in the text', () => {
        expect(lessonProblems([{ ...valid, idea: 'Ask Stem one? now.' }], citations))
            .toEqual(['valid: text contains the question stem "Stem one?"']);
    });

    it('reports more than 400 words', () => {
        expect(lessonProblems([{ ...valid, idea: 'word '.repeat(401) }], citations))
            .toEqual(['valid: 408 words, over the limit of 400']);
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
