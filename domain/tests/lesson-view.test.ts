import { describe, it, expect } from 'vitest';
import { areaOf, buildLessonView, lessonCountFor, lessonIndex, lessonSummaries, nextLessonOf } from '../src/lessons/lesson-view.js';
import { toolSelection } from '../src/lessons/agentic_coding.js';
import { citationsByStem } from '../src/generated/practice-citations.js';
import type { PracticeCitation } from '../src/generated/practice-citations.js';
import { roleTracks } from '../src/role-track.js';
import type { Lesson } from '../src/lessons/lesson.js';
import { allLessons } from '../src/lessons/index.js';

const citation = (claimId: string, area: string): PracticeCitation => ({
    area,
    claimId,
    claim: `Claim ${claimId}`,
    grade: 'strong',
    boundary: '',
    role: 'key',
    sources: [],
});

const lessonOf = (area: string, claimIds: string[]): Lesson => ({ ...toolSelection, area, claimIds });

describe('buildLessonView question count', () => {
    it('counts a stem once when it lists two of the claims', () => {
        const citations = { 'Stem one?': [citation('a-1', 'a'), citation('a-2', 'a')] };

        expect(buildLessonView(lessonOf('a', ['a-1', 'a-2']), citations, []).questionCount).toBe(1);
    });

    it('skips a stem whose listed claim has another area', () => {
        const citations = { 'Stem one?': [citation('a-1', 'b')] };

        expect(buildLessonView(lessonOf('a', ['a-1']), citations, []).questionCount).toBe(0);
    });
});

describe('areaOf', () => {
    it('turns each dash into an underscore', () => {
        expect(areaOf('agentic-coding')).toBe('agentic_coding');
    });
});

describe('buildLessonView branch', () => {
    it('gives null ids when the area has no branch', () => {
        const view = buildLessonView(lessonOf('no_such_area', []), {}, roleTracks);

        expect({ branchId: view.branchId, trackId: view.trackId }).toEqual({ branchId: null, trackId: null });
    });

    it('finds the branch and track of the tool selection lesson on real data', () => {
        const view = buildLessonView(toolSelection, citationsByStem, roleTracks);

        expect({ questionCount: view.questionCount, branchId: view.branchId, trackId: view.trackId })
            .toEqual({ questionCount: 1, branchId: 'agentic-coding', trackId: 'ai-assisted-developer' });
    });
});

describe('lessonSummaries', () => {
    it('lists only the lessons of the area', () => {
        expect(lessonSummaries([toolSelection], 'agentic_coding', citationsByStem))
            .toEqual([{
                id: 'tool-selection',
                title: 'How an agent chooses a tool',
                questionCount: 1,
                opening: 'Have you ever opened a kitchen drawer to grab one spatula and found seven of them?',
                minutes: 3,
                group: 'Agent Loops & Tools',
            }]);
        expect(lessonSummaries([toolSelection], 'prompting', citationsByStem)).toEqual([]);
    });
});

describe('lessonIndex', () => {
    it('lists both lessons of a shared claim, in lesson order', () => {
        const first = { ...toolSelection, id: 'first', title: 'First', claimIds: ['a-1'] };
        const second = { ...toolSelection, id: 'second', title: 'Second', claimIds: ['a-1', 'a-2'] };

        expect(lessonIndex([first, second])).toEqual({
            'a-1': [{ id: 'first', title: 'First' }, { id: 'second', title: 'Second' }],
            'a-2': [{ id: 'second', title: 'Second' }],
        });
    });
});

describe('lessonCountFor', () => {
    it('counts the lessons of one area', () => {
        expect({
            agentic: lessonCountFor([toolSelection], 'agentic_coding'),
            prompting: lessonCountFor([toolSelection], 'prompting'),
        }).toEqual({ agentic: 1, prompting: 0 });
    });
});

describe('lessonSummaries read time', () => {
    // 201 words at 200 a minute rounds up to 2.
    it('rounds the minutes up', () => {
        const lesson = { ...toolSelection, idea: Array(201).fill('word').join(' '), why: [], evidence: [], myth: undefined, applyIntro: '', apply: [], close: '' };

        expect(lessonSummaries([lesson], 'agentic_coding', {})[0].minutes).toBe(2);
    });
});

describe('lessonSummaries opening', () => {
    it('keeps a sentence whole across et al.', () => {
        const lesson = { ...toolSelection, idea: 'Smith et al. found it. It held.' };

        expect(lessonSummaries([lesson], 'agentic_coding', {})[0].opening).toBe('Smith et al. found it.');
    });
});

describe('lessonSummaries groups', () => {
    const first = { ...toolSelection, id: 'first', title: 'First' };
    const second = { ...toolSelection, id: 'second', title: 'Second' };
    const groups = [{ title: 'Later', lessonIds: ['second'] }, { title: 'Earlier', lessonIds: ['first'] }];

    it('lists the lessons in group order, each with its group title', () => {
        expect(lessonSummaries([first, second], 'agentic_coding', {}, groups).map(s => [s.id, s.group]))
            .toEqual([['second', 'Later'], ['first', 'Earlier']]);
    });

    it('puts the six Prompting groups in reading order on real data', () => {
        const titles = lessonSummaries(allLessons, 'prompting', citationsByStem).map(s => s.group);

        expect([...new Set(titles)]).toEqual([
            'Prompt Format & Wording', 'Instructions & Examples', 'Personas & Tone',
            'Chain of Thought & Faithfulness', 'Multi-Turn & Long Runs', 'Technique Choice & Portability',
        ]);
    });
});

describe('lessonSummaries Agents & Tool Use groups', () => {
    it('puts the six Agents & Tool Use groups in reading order on real data', () => {
        const titles = lessonSummaries(allLessons, 'agentic_coding', citationsByStem).map(s => s.group);

        expect([...new Set(titles)]).toEqual([
            'Agent Loops & Tools', 'Context Files & Memory', 'Delegation & Oversight',
            'Verification & Benchmarks', 'Guardrails & Permissions', 'Multi-Agent Coordination',
        ]);
    });
});

/** QUIZ-657. The lesson after this one, along the order the list shows. */
describe('nextLessonOf', () => {
    const first = { ...toolSelection, id: 'first', title: 'First' };
    const second = { ...toolSelection, id: 'second', title: 'Second' };
    const stray = { ...toolSelection, id: 'stray', title: 'Stray' };
    const groups = [{ title: 'Later', lessonIds: ['second'] }, { title: 'Earlier', lessonIds: ['first'] }];

    it('leads the last lesson of a group to the first lesson of the next group', () => {
        expect(nextLessonOf([first, second], second, groups)).toEqual({ id: 'first', title: 'First' });
    });

    // QUIZ-663 changed this: an earlier lesson not completed is still ahead.
    it('leads the last lesson of an area nowhere once every earlier lesson is completed', () => {
        expect(nextLessonOf([first, second], first, groups, new Set(['second']))).toBe(null);
    });

    it('leads a lesson no group lists nowhere', () => {
        expect(nextLessonOf([first, second, stray], stray, groups)).toBe(null);
    });

    it('follows allLessons order in an area with no groups', () => {
        expect(nextLessonOf([first, second], first, [])).toEqual({ id: 'second', title: 'Second' });
    });

    // QUIZ-663. One group of three, read first to third.
    describe('with lessons the player completed', () => {
        const third = { ...toolSelection, id: 'third', title: 'Third' };
        const inOrder = [{ title: 'Only', lessonIds: ['first', 'second', 'third'] }];
        const lessons = [first, second, third];

        it('passes over a completed next lesson', () => {
            expect(nextLessonOf(lessons, first, inOrder, new Set(['second']))).toEqual({ id: 'third', title: 'Third' });
        });

        it('goes back to the earliest lesson not completed when every later one is', () => {
            expect(nextLessonOf(lessons, third, inOrder, new Set(['second']))).toEqual({ id: 'first', title: 'First' });
        });

        it('leads nowhere when every other lesson is completed', () => {
            expect(nextLessonOf(lessons, second, inOrder, new Set(['first', 'third']))).toBe(null);
        });
    });

    it('crosses from Prompt Format & Wording to Instructions & Examples on real data', () => {
        const lastOfFormat = allLessons.find(lesson => lesson.id === 'wording-and-structure-that-help')!;

        expect(nextLessonOf(allLessons, lastOfFormat)).toEqual({ id: 'choosing-few-shot-examples', title: 'Choosing few-shot examples' });
    });
});
