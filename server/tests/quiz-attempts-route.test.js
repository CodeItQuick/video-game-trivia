import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
import { readyApp } from './support/app.js';
import { completeLessons, getJson, playToGameOver, sitDrafted, sitQuestions } from './support/sittings.js';

/**
QUIZ-1115, QUIZ-1116, QUIZ-1118, QUIZ-1120, QUIZ-1125. The track sends each
topic quiz, the whole-branch quiz and the role test with its attempts, and the
next lesson of each branch.
*/
const server = {};

beforeAll(async () => {
    await readyApp();
}, 60_000);

beforeEach(async () => {
    const ready = await readyApp();
    server.app = ready.fastify;
    // The draw at 0 puts the right answer at RIGHT_ON_A_ZERO_DRAW on every question.
    const random = vi.spyOn(Math, 'random');
    random.mockReturnValue(0);
});

afterEach(() => vi.restoreAllMocks());

const readTrack = playerId => getJson(server.app, `/api/track?track=ai-assisted-developer&player_id=${playerId}`);

const agentsBranch = async playerId => {
    const track = await readTrack(playerId);
    const agenticCoding = track.branches.find(branch => branch.id === 'agentic-coding');
    return agenticCoding;
};

const loopsTopic = async playerId => {
    const branch = await agentsBranch(playerId);
    const topic = branch.topics.find(candidate => candidate.title === 'Agent Loops & Tools');
    return topic;
};

/**
The score fields of a summary, without the times the clock decides.
*/
const scoreOf = attempt => ({ correct: attempt.correct, total: attempt.total });

describe('GET /api/track quiz attempts', () => {
    it('marks a topic quiz taken at 4 of 10, without a pass', async () => {
        await sitDrafted(server.app, 'taker-4', ['Agent Loops & Tools'], 4);

        const topic = await loopsTopic('taker-4');

        const shown = { taken: topic.taken, passed: topic.passed, latest: scoreOf(topic.quiz.latest) };
        expect(shown).toEqual({ taken: true, passed: false, latest: { correct: 4, total: 10 } });
    });

    it('keeps the better first score as best after a lower retake', async () => {
        await sitDrafted(server.app, 'retaker', ['Agent Loops & Tools'], 7);
        await sitDrafted(server.app, 'retaker', ['Agent Loops & Tools'], 5);

        const { quiz } = await loopsTopic('retaker');

        const shown = { attempts: quiz.attempts, latest: scoreOf(quiz.latest), best: scoreOf(quiz.best) };
        expect(shown).toEqual({ attempts: 2, latest: { correct: 5, total: 10 }, best: { correct: 7, total: 10 } });
    });

    it('records no attempt for a topic quiz left before its last question', async () => {
        const topicQuery = `questioner_type=agentic-coding&player_id=leaver&tags=${encodeURIComponent('Agent Loops & Tools')}`;
        await sitQuestions(server.app, topicQuery, 3);

        const topic = await loopsTopic('leaver');

        expect(topic.taken).toBe(false);
        expect(topic.quiz).toBeNull();
    });

    it('records a whole-branch sitting on the branch and on no topic', async () => {
        await sitDrafted(server.app, 'brancher', [], 6);

        const branch = await agentsBranch('brancher');

        const takenTopics = branch.topics.filter(topic => topic.taken);
        const shown = { branchLatest: scoreOf(branch.branchQuiz.latest), takenTopics };
        expect(shown).toEqual({ branchLatest: { correct: 6, total: 10 }, takenTopics: [] });
    });

    it('records a role test on the track and on no branch', async () => {
        await playToGameOver(server.app, 'ai-assisted-developer', 'role-taker');

        const track = await readTrack('role-taker');

        const branchQuizzes = track.branches.filter(branch => branch.branchQuiz !== null);
        expect({ attempts: track.roleTest.attempts, branchQuizzes }).toEqual({ attempts: 1, branchQuizzes: [] });
    });

    it('names the second lesson as next after the first is complete', async () => {
        await completeLessons(server.app, 'reader', ['what-drives-agent-result']);

        const branch = await agentsBranch('reader');

        expect(branch.nextLesson).toEqual({ id: 'why-agents-fail', title: 'Why agents fail on real tasks', topic: 'Agent Loops & Tools' });
    });

    // QUIZ-1192.
    it('counts a quiz once after a second try', async () => {
        await sitDrafted(server.app, 'second-try', ['Agent Loops & Tools'], 4);
        await sitDrafted(server.app, 'second-try', ['Agent Loops & Tools'], 8);

        const { topics } = await agentsBranch('second-try');

        const takenTitles = topics.filter(topic => topic.taken).map(topic => topic.title);
        expect(takenTitles).toEqual(['Agent Loops & Tools']);
    });

    // QUIZ-1192.
    it('leaves no lesson open when every lesson that exists is complete', async () => {
        const { lessons } = await getJson(server.app, '/api/lessons?area=agentic_coding&player_id=finisher');
        const lessonIds = lessons.map(lesson => lesson.id);
        await completeLessons(server.app, 'finisher', ['a-lesson-that-left', ...lessonIds]);

        const { lessonCount, lessonsCompleted, topics, nextLesson } = await agentsBranch('finisher');

        const openTopics = topics.filter(topic => topic.lessonsCompleted !== topic.lessonCount);
        expect(lessonCount - lessonsCompleted).toBe(0);
        expect({ openTopics, nextLesson }).toEqual({ openTopics: [], nextLesson: null });
    });
});
