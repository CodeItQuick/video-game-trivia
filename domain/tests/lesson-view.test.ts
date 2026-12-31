import { describe, it, expect } from 'vitest';
import { areaOf, branchTopics, buildLessonView, lessonCountFor, areAllLessonsCompleted, lessonIndex, lessonSummaries, nextLessonOf } from '../src/lessons/lesson-view.js';
import { toolSelection } from '../src/lessons/agentic-coding.js';
import { whatTemperatureChanges } from '../src/lessons/llm-fundamentals.js';
import { citationsByStem } from '../src/generated/practice-citations.js';
import type { PracticeCitation } from '../src/generated/practice-citations.js';
import { roleTracks } from '../src/role-track.js';
import type { Lesson } from '../src/lessons/lesson.js';
import { allLessons } from '../src/lessons/index.js';

const areaCitation = (claimId: string, area: string): PracticeCitation => ({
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
        const citations = { 'Stem one?': [areaCitation('a-1', 'a'), areaCitation('a-2', 'a')] };

        const lesson = lessonOf('a', ['a-1', 'a-2']);
        const view = buildLessonView(lesson, citations, []);

        expect(view.questionCount).toBe(1);
    });

    it('skips a stem whose listed claim has another area', () => {
        const citations = { 'Stem one?': [areaCitation('a-1', 'b')] };

        const lesson = lessonOf('a', ['a-1']);
        const view = buildLessonView(lesson, citations, []);

        expect(view.questionCount).toBe(0);
    });
});

describe('areaOf', () => {
    it('turns each dash into an underscore', () => {
        const area = areaOf('agentic-coding');
        expect(area).toBe('agentic_coding');
    });
});

describe('buildLessonView branch', () => {
    it('gives no ids when the area has no branch', () => {
        const lesson = lessonOf('no_such_area', []);
        const view = buildLessonView(lesson, {}, roleTracks);

        expect([view.branchId, view.trackId]).toEqual([undefined, undefined]);
    });

    it('finds the branch and track of the tool selection lesson on real data', () => {
        const view = buildLessonView(toolSelection, citationsByStem, roleTracks);

        expect({ questionCount: view.questionCount, branchId: view.branchId, trackId: view.trackId })
            .toEqual({ questionCount: 1, branchId: 'agentic-coding', trackId: 'ai-assisted-developer' });
    });

    // QUIZ-1407. The head of a lesson with a bet names its subject.
    it('names the subject of the tool selection lesson', () => {
        const { branchLabel } = buildLessonView(toolSelection, citationsByStem, roleTracks);

        expect(branchLabel).toBe('Agents & Tool Use');
    });
});

describe('lessonSummaries', () => {
    it('lists only the lessons of the area', () => {
        const agenticSummaries = lessonSummaries([toolSelection], 'agentic_coding', citationsByStem);
        expect(agenticSummaries)
            .toEqual([{
                id: 'tool-selection',
                title: 'How an agent chooses a tool',
                questionCount: 1,
                opening: 'Have you ever opened a kitchen drawer to grab one spatula and found seven of them?',
                minutes: 2,
                group: 'Agent Loops & Tools',
            }]);
        const promptingSummaries = lessonSummaries([toolSelection], 'prompting', citationsByStem);
        expect(promptingSummaries).toEqual([]);
    });
});

describe('lessonIndex', () => {
    it('lists both lessons of a shared claim, in lesson order', () => {
        const first = { ...toolSelection, id: 'first', title: 'First', claimIds: ['a-1'] };
        const second = { ...toolSelection, id: 'second', title: 'Second', claimIds: ['a-1', 'a-2'] };

        const index = lessonIndex([first, second]);

        expect(index).toEqual({
            'a-1': [{ id: 'first', title: 'First' }, { id: 'second', title: 'Second' }],
            'a-2': [{ id: 'second', title: 'Second' }],
        });
    });
});

describe('lessonCountFor', () => {
    it('counts the lessons of one area', () => {
        const counts = {
            agentic: lessonCountFor([toolSelection], 'agentic_coding'),
            prompting: lessonCountFor([toolSelection], 'prompting'),
        };

        expect(counts).toEqual({ agentic: 1, prompting: 0 });
    });
});

// QUIZ-889. A topic is a lesson group; a category with no group is a topic with no lessons.
describe('branchTopics', () => {
    const groups = [{ title: 'Agent Loops & Tools', lessonIds: ['tool-selection', 'not-written'] }];

    it('lists the groups first, with only the lessons that exist', () => {
        const topics = branchTopics([toolSelection], 'agentic_coding', ['Agent Loops & Tools'], groups);
        expect(topics)
            .toEqual([{ title: 'Agent Loops & Tools', lessonIds: ['tool-selection'] }]);
    });

    it('adds a category with no group as a topic with no lessons', () => {
        const topics = branchTopics([toolSelection], 'agentic_coding', ['Agent Loops & Tools', 'Sandboxing'], groups);
        expect(topics)
            .toEqual([
                { title: 'Agent Loops & Tools', lessonIds: ['tool-selection'] },
                { title: 'Sandboxing', lessonIds: [] },
            ]);
    });

    it('lists the categories alone for an area with no lessons', () => {
        const topics = branchTopics([], 'ai_security', ['Prompt Injection', 'Data Leakage'], []);
        expect(topics)
            .toEqual([
                { title: 'Prompt Injection', lessonIds: [] },
                { title: 'Data Leakage', lessonIds: [] },
            ]);
    });
});

// QUIZ-891. The lessons are the second gate on a complete branch.
describe('areAllLessonsCompleted', () => {
    const other = { ...toolSelection, id: 'other' };

    it('is false while one lesson of the area is not completed', () => {
        const isCompleted = areAllLessonsCompleted([toolSelection, other], 'agentic_coding', { 'tool-selection': 'completed', other: 'started' });
        expect(isCompleted).toBe(false);
    });

    it('is true once every lesson of the area is completed', () => {
        const isCompleted = areAllLessonsCompleted([toolSelection, other], 'agentic_coding', { 'tool-selection': 'completed', other: 'completed' });
        expect(isCompleted).toBe(true);
    });

    it('is true for an area with no lessons', () => {
        const isCompleted = areAllLessonsCompleted([toolSelection], 'ai_security', {});
        expect(isCompleted).toBe(true);
    });
});

describe('lessonSummaries read time', () => {
    // 201 words at 200 a minute rounds up to 2.
    it('rounds the minutes up', () => {
        const words = Array.from({ length: 201 }, () => 'word');
        const idea = words.join(' ');
        const lesson = { ...toolSelection, idea, myth: undefined, applyIntro: '', apply: [], close: '' };

        const summaries = lessonSummaries([lesson], 'agentic_coding', {});
        const minutes = summaries[0].minutes;

        expect(minutes).toBe(2);
    });
});

describe('lessonSummaries opening', () => {
    it('keeps a sentence whole across et al.', () => {
        const lesson = { ...toolSelection, idea: 'Smith et al. found it. It held.' };

        const summaries = lessonSummaries([lesson], 'agentic_coding', {});
        const opening = summaries[0].opening;

        expect(opening).toBe('Smith et al. found it.');
    });
});

// QUIZ-1411. The card of a lesson that the player plays.
describe('lessonSummaries of a lesson with a bet', () => {
    it('opens on the belief, and takes four minutes', () => {
        const summaries = lessonSummaries([whatTemperatureChanges], 'llm_fundamentals', citationsByStem);

        expect(summaries).toMatchObject([{ opening: '“Turn the temperature down and it gets smarter.”', minutes: 4 }]);
    });
});

describe('lessonSummaries groups', () => {
    const first = { ...toolSelection, id: 'first', title: 'First' };
    const second = { ...toolSelection, id: 'second', title: 'Second' };
    const groups = [{ title: 'Later', lessonIds: ['second'] }, { title: 'Earlier', lessonIds: ['first'] }];

    it('lists the lessons in group order, each with its group title', () => {
        const summaries = lessonSummaries([first, second], 'agentic_coding', {}, groups);
        const placed = summaries.map(s => [s.id, s.group]);

        expect(placed).toEqual([['second', 'Later'], ['first', 'Earlier']]);
    });

    it('gives no group to a lesson in an area with no groups', () => {
        const summaries = lessonSummaries([first], 'agentic_coding', {}, []);
        const placed = summaries.map(s => [s.id, s.group]);

        expect(placed).toEqual([['first', undefined]]);
    });

    it('puts the six Prompting groups in reading order on real data', () => {
        const summaries = lessonSummaries(allLessons, 'prompting', citationsByStem);
        const titles = summaries.map(s => s.group);

        const groupsInOrder = [...new Set(titles)];

        expect(groupsInOrder).toEqual([
            'Prompt Format & Wording', 'Instructions & Examples', 'Personas & Tone',
            'Chain of Thought & Faithfulness', 'Multi-Turn & Long Runs', 'Technique Choice & Portability',
        ]);
    });
});

describe('lessonSummaries Agents & Tool Use groups', () => {
    it('puts the six Agents & Tool Use groups in reading order on real data', () => {
        const summaries = lessonSummaries(allLessons, 'agentic_coding', citationsByStem);
        const titles = summaries.map(s => s.group);

        const groupsInOrder = [...new Set(titles)];

        expect(groupsInOrder).toEqual([
            'Agent Loops & Tools', 'Context Files & Memory', 'Delegation & Oversight',
            'Verification & Benchmarks', 'Guardrails & Permissions', 'Multi-Agent Coordination',
        ]);
    });
});

/**
QUIZ-657. The lesson after this one, along the order the list shows.
*/
describe('nextLessonOf', () => {
    const first = { ...toolSelection, id: 'first', title: 'First' };
    const second = { ...toolSelection, id: 'second', title: 'Second' };
    const stray = { ...toolSelection, id: 'stray', title: 'Stray' };
    const groups = [{ title: 'Later', lessonIds: ['second'] }, { title: 'Earlier', lessonIds: ['first'] }];

    it('leads the last lesson of a group to the first lesson of the next group', () => {
        const next = nextLessonOf([first, second], second, groups);
        expect(next).toEqual({ id: 'first', title: 'First' });
    });

    // QUIZ-676. The last lesson ends the branch, so it does not go back to the first.
    it('leads the last lesson of an area nowhere', () => {
        const next = nextLessonOf([first, second], first, groups);
        expect(next).toBeUndefined();
    });

    it('leads a lesson no group lists nowhere', () => {
        const next = nextLessonOf([first, second, stray], stray, groups);
        expect(next).toBeUndefined();
    });

    it('follows allLessons order in an area with no groups', () => {
        const next = nextLessonOf([first, second], first, []);
        expect(next).toEqual({ id: 'second', title: 'Second' });
    });

    it('crosses from Prompt Format & Wording to Instructions & Examples on real data', () => {
        const lastOfFormat = allLessons.find(lesson => lesson.id === 'wording-and-structure-that-help')!;

        const next = nextLessonOf(allLessons, lastOfFormat);
        expect(next).toEqual({ id: 'choosing-few-shot-examples', title: 'Choosing few-shot examples' });
    });
});
