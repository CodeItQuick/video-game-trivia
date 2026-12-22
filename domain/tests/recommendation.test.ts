import { describe, expect, it } from 'vitest';
import { curriculumActivities, personalPath, recommendedActivities, reviewsToOffer, type LearnerFacts, type StudyBranch, type StudyTopic } from '../src/recommendation';
import type { TopicStrength } from '../src/topic-strength';
import absentValues from './fixtures/absent.json';

const { absent } = absentValues;

const lesson = (id: string, isCompleted = false) => ({ id, title: `Lesson ${id}`, completed: isCompleted, minutes: 4 });
const topic = (title: string, fields: Partial<StudyTopic> = {}): StudyTopic => ({ title, passed: false, lessons: [lesson(`${title}-1`)], ...fields });
const FINISHED = { passed: true, lessons: [lesson('done', true)] };

const branch = (id: string, fields: Partial<StudyBranch> = {}): StudyBranch => ({
    id,
    label: `Branch ${id}`,
    questionerType: id,
    dependsOn: [],
    locked: false,
    complete: false,
    branchQuizTaken: false,
    topics: [topic(`${id} topic`)],
    nextLesson: lesson(`${id}-next`),
    ...fields,
});
const COMPLETE = branch('complete', { complete: true, branchQuizTaken: true, nextLesson: absent, topics: [topic('finished topic', FINISHED)] });

const strength = (title: string, correct: number, state: TopicStrength['state']): TopicStrength => ({
    questionerType: 'one', topic: title, all: { answered: 10, correct }, recent: { answered: 10, correct }, state,
});

const facts = (fields: Partial<LearnerFacts> = {}): LearnerFacts => ({
    branches: [branch('one')], openSessions: [], openLesson: absent, reviewsWanted: 0, openMistakes: 0, strengths: [], studiedClaims: 0, path: 'recommended', ...fields,
});
const OPEN_LESSON = { id: 'half-read', title: 'Half read', topic: 'one topic', branch: 'Branch one', step: 3, minutes: 2 };
const EVERYTHING = facts({
    openSessions: [{ id: 'review-1', mode: 'review', left: 4, total: 10 }],
    openLesson: OPEN_LESSON,
    reviewsWanted: 5,
    openMistakes: 12,
    strengths: [strength('one topic', 3, 'weak')],
    studiedClaims: 30,
});

const idsOf = (activities: { id: string }[]): string[] => activities.map(activity => activity.id);

describe('reviewsToOffer', () => {
    it.each([
        ['one session at most', 90, 0, {}, 10],
        ['the length that the player chose', 90, 0, { sessionLength: 20 }, 20],
        ['only what is due', 3, 0, {}, 3],
        ['what is left of the target', 90, 4, { dailyTarget: 6 }, 2],
        ['nothing past the target', 90, 9, { dailyTarget: 6 }, 0],
        ['nothing when reviews are off', 90, 0, { reviewsOff: true }, 0],
    ])('offers %s', (_name, due, reviewedToday, choices, expected) => {
        const offered = reviewsToOffer(due, reviewedToday, choices);
        expect(offered).toBe(expected);
    });
});

describe('recommendedActivities', () => {
    it('follows the order of the epic', () => {
        const activities = recommendedActivities(EVERYTHING);
        expect(idsOf(activities)).toEqual(['session:review-1', 'lesson:half-read', 'review', 'practice', 'study:one:one topic', 'lesson:one topic-1', 'mixed']);
    });

    it('gives the same order for the same facts', () => {
        const first = recommendedActivities(EVERYTHING);
        const second = recommendedActivities(EVERYTHING);
        expect(second).toEqual(first);
    });

    it.each([
        [1, 'Review 1 claim', 'It is due, and a review now helps you to remember it.'],
        [5, 'Review 5 claims', 'They are due, and a review now helps you to remember them.'],
    ])('names a review of %i', (reviewsWanted, title, reason) => {
        const [activity] = recommendedActivities(facts({ reviewsWanted }));
        expect([activity!.title, activity!.reason]).toEqual([title, reason]);
    });

    it('says how many questions are left in an open session', () => {
        const [activity] = recommendedActivities(EVERYTHING);
        expect([activity!.title, activity!.reason, activity!.minutes]).toEqual(['Finish your review', '4 questions left of 10.', 4]);
    });

    it('offers 10 of 12 open mistakes, and says that there are 12', () => {
        const [activity] = recommendedActivities(facts({ openMistakes: 12 }));
        expect([activity!.title, activity!.reason]).toEqual(['Practice 10 mistakes', 'You have 12 open mistakes.']);
    });

    it('names one mistake in the singular', () => {
        const [activity] = recommendedActivities(facts({ openMistakes: 1 }));
        expect([activity!.title, activity!.reason]).toEqual(['Practice 1 mistake', 'You have 1 open mistake.']);
    });

    it('offers the quiz of a weak topic whose lessons are read', () => {
        const branches = [branch('one', { topics: [topic('one topic', { lessons: [lesson('read', true)], passed: true })], nextLesson: absent })];
        const [activity] = recommendedActivities(facts({ branches, strengths: [strength('one topic', 3, 'weak')] }));
        expect([activity!.kind, activity!.reason]).toEqual(['topic-quiz', 'Only 3 of your last 10 answers were right.']);
    });

    it('leaves a weak topic of a locked branch out', () => {
        const branches = [branch('one', { locked: true })];
        const activities = recommendedActivities(facts({ branches, strengths: [strength('one topic', 3, 'weak')] }));
        expect(activities).toEqual([]);
    });

    it('names one activity once when two rules find it', () => {
        const openLesson = { ...OPEN_LESSON, id: 'one topic-1' };
        const activities = recommendedActivities(facts({ openLesson }));
        expect(idsOf(activities)).toEqual(['lesson:one topic-1']);
    });

    it('offers only a mixed review when everything is complete', () => {
        const activities = recommendedActivities(facts({ branches: [COMPLETE], studiedClaims: 30 }));
        expect(idsOf(activities)).toEqual(['mixed']);
    });
});

describe('curriculumActivities', () => {
    it('offers a topic quiz when every lesson of the topic is read', () => {
        const branches = [branch('one', { topics: [topic('read topic', { lessons: [lesson('read', true)] }), topic('next topic')] })];
        const [activity] = curriculumActivities(facts({ branches }));
        expect(activity!.id).toBe('topic-quiz:one:read topic');
    });

    it('offers the next lesson that is not completed', () => {
        const branches = [branch('one', { topics: [topic('a topic', { lessons: [lesson('first', true), lesson('second')] })] })];
        const [activity] = curriculumActivities(facts({ branches }));
        expect(activity!.id).toBe('lesson:second');
    });

    it('offers a lesson that no topic holds', () => {
        const branches = [branch('one', { topics: [topic('finished topic', FINISHED)], nextLesson: lesson('loose') })];
        const [activity] = curriculumActivities(facts({ branches }));
        expect(activity!.id).toBe('lesson:loose');
    });

    it('offers the quiz of a topic that has no lessons', () => {
        const branches = [branch('one', { topics: [topic('quiz only', { lessons: [] })], nextLesson: absent })];
        const [activity] = curriculumActivities(facts({ branches }));
        expect(activity!.id).toBe('topic-quiz:one:quiz only');
    });

    it('offers the whole-branch quiz when every topic is complete', () => {
        const branches = [branch('one', { topics: [topic('finished topic', FINISHED)], nextLesson: absent })];
        const [activity] = curriculumActivities(facts({ branches }));
        expect(activity!.id).toBe('branch-quiz:one');
    });

    it('goes to the next branch when one is complete', () => {
        const [activity] = curriculumActivities(facts({ branches: [COMPLETE, branch('two')] }));
        expect(activity!.id).toBe('lesson:two topic-1');
    });

    it('finishes a branch before it starts the next one', () => {
        const readAndPassed = branch('one', { topics: [topic('finished topic', FINISHED)], nextLesson: absent });
        const activities = curriculumActivities(facts({ branches: [readAndPassed, branch('two')] }));
        expect(idsOf(activities)).toEqual(['branch-quiz:one', 'lesson:two topic-1']);
    });

    it('offers a lesson that no topic holds before the lessons of the next branch', () => {
        const loose = branch('one', { topics: [topic('finished topic', FINISHED)], nextLesson: lesson('loose') });
        const [activity] = curriculumActivities(facts({ branches: [loose, branch('two')] }));
        expect(activity!.id).toBe('lesson:loose');
    });

    it('does not say that topics are complete in a branch with no topic', () => {
        const empty = branch('one', { topics: [], nextLesson: absent });
        const [activity] = curriculumActivities(facts({ branches: [empty] }));
        expect(activity!.reason).toBe('The next quiz of your track.');
    });

    it.each([
        ['personal', 'lesson:weak topic-1'],
        ['recommended', 'lesson:new topic-1'],
    ] as const)('starts the %s path at %s', (path, expected) => {
        const branches = [branch('one', { topics: [topic('new topic'), topic('weak topic')] })];
        const [activity] = curriculumActivities(facts({ branches, strengths: [strength('weak topic', 3, 'weak')], path }));
        expect(activity!.id).toBe(expected);
    });

    it('offers no quiz of a known topic on the personal path while a new topic is left', () => {
        const known = topic('known topic', { lessons: [lesson('read', true)] });
        const branches = [branch('one', { topics: [known, topic('new topic')] })];
        const activities = curriculumActivities(facts({ branches, strengths: [strength('known topic', 9, 'known')], path: 'personal' }));
        expect(idsOf(activities)).toEqual(['lesson:new topic-1']);
    });

    it('describes a whole-branch quiz by its name and its time', () => {
        const branches = [branch('one', { topics: [topic('finished topic', FINISHED)], nextLesson: absent })];
        const [activity] = curriculumActivities(facts({ branches }));
        expect([activity!.kind, activity!.title, activity!.minutes, activity!.reason]).toEqual(['branch-quiz', 'Whole-branch quiz: Branch one', 10, 'Every topic of this branch is complete.']);
    });

    it('offers the known topics on the personal path once no other is left', () => {
        const branches = [branch('one', { topics: [topic('known topic')] })];
        const [activity] = curriculumActivities(facts({ branches, strengths: [strength('known topic', 9, 'known')], path: 'personal' }));
        expect(activity!.id).toBe('lesson:known topic-1');
    });

    it.each([
        ['waits for a branch that is not complete', branch('one'), []],
        ['does not wait for a locked branch', branch('one', { locked: true }), ['lesson:two topic-1']],
        ['does not wait for a branch with no quiz', branch('one', { questionerType: absent }), ['lesson:two topic-1']],
        ['does not wait for a complete branch', branch('one', { complete: true, branchQuizTaken: true, nextLesson: absent, topics: [] }), ['lesson:two topic-1']],
    ])('%s', (_name, dependency, expected) => {
        const activities = curriculumActivities(facts({ branches: [dependency, branch('two', { dependsOn: ['one'] })] }));
        expect(idsOf(activities).filter(id => id.includes('two'))).toEqual(expected);
    });

    it('skips a known topic on the personal path', () => {
        const branches = [branch('one', { topics: [topic('known topic'), topic('new topic')] })];
        const [activity] = curriculumActivities(facts({ branches, strengths: [strength('known topic', 9, 'known')], path: 'personal' }));
        expect(activity!.id).toBe('lesson:new topic-1');
    });
});

describe('personalPath', () => {
    const branches = [
        branch('one', { topics: [topic('new topic'), topic('known topic'), topic('weak topic'), topic('finished topic', FINISHED)] }),
        branch('two', { dependsOn: ['one'], topics: [topic('later topic')] }),
    ];
    const strengths = [strength('weak topic', 3, 'weak'), strength('known topic', 9, 'known')];

    it('puts weak topics first, then new ones, then those that wait, then known ones', () => {
        const path = personalPath(branches, strengths);
        expect(path.map(entry => [entry.topic, entry.state])).toEqual([
            ['weak topic', 'weak'], ['new topic', 'next'], ['later topic', 'later'], ['known topic', 'known'],
        ]);
    });

    it('says why each topic is in its place', () => {
        const path = personalPath(branches, strengths);
        expect(path.map(entry => entry.reason)).toEqual([
            'Needs work: 3 of your last 10 answers were right.',
            'You have not answered a question on it yet.',
            'Comes after Branch one.',
            'You know this: 9 of your last 10 answers were right.',
        ]);
    });

    it('leaves out a locked branch, a branch with no quiz and a finished topic', () => {
        const path = personalPath([COMPLETE, branch('locked', { locked: true }), branch('planned', { questionerType: absent }), branch('one')], []);
        expect(path.map(entry => entry.topic)).toEqual(['one topic']);
    });

    it('brings back a finished topic that became weak', () => {
        const finished = branch('one', { topics: [topic('finished topic', FINISHED)] });
        const path = personalPath([finished], [strength('finished topic', 3, 'weak')]);
        expect(path.map(entry => entry.state)).toEqual(['weak']);
    });

    it('keeps a passed topic whose lessons are not all read', () => {
        const path = personalPath([branch('one', { topics: [topic('passed topic', { passed: true })] })], []);
        expect(path.map(entry => entry.topic)).toEqual(['passed topic']);
    });

    it('does not take the strength of a topic with the same name in another quiz', () => {
        const path = personalPath([branch('two', { topics: [topic('shared name')] })], [strength('shared name', 3, 'weak')]);
        expect(path.map(entry => entry.state)).toEqual(['next']);
    });

    it('names only the branches that still hold a topic back', () => {
        const waiting = branch('three', { dependsOn: ['complete', 'one'], topics: [topic('waiting topic')] });
        const path = personalPath([COMPLETE, branch('one'), waiting], []);
        expect(path.at(-1)!.reason).toBe('Comes after Branch one.');
    });

    it('puts the weakest topic first', () => {
        const twoWeak = [strength('known topic', 6, 'weak'), strength('weak topic', 1, 'weak')];
        const path = personalPath(branches, twoWeak);
        expect(path.slice(0, 2).map(entry => entry.topic)).toEqual(['weak topic', 'known topic']);
    });

    it('counts the lessons read apart from what is known', () => {
        const path = personalPath(branches, strengths);
        const known = path.at(-1)!;
        expect([known.lessonsCompleted, known.lessonCount, known.passed]).toEqual([0, 1, false]);
    });
});
