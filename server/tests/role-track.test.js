import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import { readyApp } from './support/app.js';
import { byCodeUnit } from './support/sorting.js';

/**
QUIZ-118. The role and its branches, served from the domain graph rather than
assembled in the component that draws it.
*/
// A fresh app for each test, read through this holder.
const server = {};

// QUIZ-842. The first load of the app and the domain build is slow on a busy
// machine, and inside the first beforeEach it ran out the 10 s hook timeout.
// Load it once here with a long timeout, so each beforeEach builds a warm app.
beforeAll(async () => {
    await readyApp();
}, 60_000);

beforeEach(async () => {
    const ready = await readyApp();
    server.app = ready.fastify;
});

const track = async (query = '') => {
    const trackRequest = { method: 'GET', url: `/api/track${query}` };
    const response = await server.app.inject(trackRequest);
    return response;
};

describe('GET /api/track', () => {
    it('serves the backend developer track', async () => {
        const response = await track('?track=backend-developer');
        const body = JSON.parse(response.body);

        expect(body.id).toBe('backend-developer');
        expect(body.label).toBe('Backend Developer');
        expect(body.branches).toHaveLength(11);
    });

    it('defaults to the backend developer track when none is named', async () => {
        const response = await track();
        const body = JSON.parse(response.body);

        expect(body.id).toBe('backend-developer');
    });

    it('gives every branch the fields the page draws', async () => {
        const response = await track();
        const body = JSON.parse(response.body);

        const fields = ['built', 'dependsOn', 'id', 'label', 'lessonCount', 'lessonsCompleted', 'locked', 'progress', 'questionerType', 'rating', 'topics'];

        const branchFields = body.branches.map((branch) => {
            const keys = Object.keys(branch);
            const sortedKeys = keys.toSorted(byCodeUnit);
            return sortedKeys;
        });
        const everyBranchFields = body.branches.map(() => fields);
        expect(branchFields).toEqual(everyBranchFields);
    });

    it('marks a branch as built exactly when it names a questioner', async () => {
        const response = await track();
        const { branches } = JSON.parse(response.body);

        const mismarked = branches.filter(branch => {
            const hasQuestioner = branch.questionerType !== null;
            return branch.built !== hasQuestioner;
        });

        const mismarkedIds = mismarked.map(branch => branch.id);
        expect(mismarkedIds).toEqual([]);
    });

    it('has a bank behind every branch as of QUIZ-127', async () => {
        const response = await track();
        const { branches } = JSON.parse(response.body);

        // The unbuilt case is still real for a branch added ahead of its bank,
        // and is covered in domain/tests/role-track.test.ts rather than here.
        const unbuilt = branches.filter(branch => !branch.built);
        expect(unbuilt).toEqual([]);
    });

    it('names only branches of this track in dependsOn', async () => {
        const response = await track();
        const { branches } = JSON.parse(response.body);
        const branchIds = branches.map(branch => branch.id);
        const ids = new Set(branchIds);

        const required = branches.flatMap(branch => branch.dependsOn);
        const foreign = required.filter((dependency) => {
            const isKnown = ids.has(dependency);
            return !isKnown;
        });

        expect(foreign).toEqual([]);
    });

    // E69. The four FDE branches go out as unbuilt, with a null type.
    it('serves the Forward Deployment Engineer track with its four FDE branches unbuilt', async () => {
        const response = await track('?track=forward-deployment-engineer');
        const { label, branches } = JSON.parse(response.body);

        const unbuilt = branches.filter(branch => !branch.built);
        const unbuiltTypes = unbuilt.map(branch => [branch.id, branch.questionerType]);
        expect({ label, count: branches.length, unbuiltTypes }).toEqual({
            label: 'Forward Deployment Engineer',
            count: 11,
            unbuiltTypes: [['customer-discovery', null], ['solution-scoping', null], ['systems-integration', null], ['pilot-delivery', null]],
        });
    });

    it('answers 404 for a track that does not exist', async () => {
        const response = await track('?track=astronaut');

        expect(response.statusCode).toBe(404);
        const body = JSON.parse(response.body);
        expect(body).toEqual({ error: 'Track not available' });
    });
});

describe('GET /api/track lessonCount', () => {
    it('counts the lessons of a branch on the AI track', async () => {
        const response = await track('?track=ai-assisted-developer');
        const { branches } = JSON.parse(response.body);
        const countEntries = branches.map(branch => [branch.id, branch.lessonCount]);
        const counts = Object.fromEntries(countEntries);

        expect({ agentic: counts['agentic-coding'], prompting: counts['prompting'], evaluation: counts['llm-evaluation'], fundamentals: counts['llm-fundamentals'], retrieval: counts['context-retrieval'], vibe: counts['vibe-coding'], specs: counts['agent-specs'], apis: counts['llm-apis'], workflow: counts['ai-workflow'], review: counts['ai-code-review'] })
            .toEqual({ agentic: 26, prompting: 35, evaluation: 24, fundamentals: 29, retrieval: 37, vibe: 26, specs: 35, apis: 40, workflow: 35, review: 35 });
    });
});

const completedOn = async (playerId) => {
    const playerQuery = `?track=ai-assisted-developer&player_id=${playerId}`;
    const response = await track(playerQuery);
    const { branches } = JSON.parse(response.body);
    const completedEntries = branches.map(branch => [branch.id, branch.lessonsCompleted]);
    const completedCounts = Object.fromEntries(completedEntries);
    return completedCounts;
};

describe('GET /api/track lessonsCompleted', () => {

    // QUIZ-662. Counted per branch, and only for the lessons that player completed.
    it('counts the lessons a player completed on the branch that teaches them', async () => {
        await server.app.inject({ method: 'POST', url: '/api/lessons/tool-selection/progress?player_id=track-reader-1', payload: { completed: true } });
        await server.app.inject({ method: 'POST', url: '/api/lessons/why-agents-fail/progress?player_id=track-reader-1', payload: { completed: false } });

        const counts = await completedOn('track-reader-1');

        expect({ agentic: counts['agentic-coding'], prompting: counts['prompting'] }).toEqual({ agentic: 1, prompting: 0 });
    });
});

const topicsOf = async (branchId, playerId = 'topic-stranger') => {
    const playerQuery = `?track=ai-assisted-developer&player_id=${playerId}`;
    const response = await track(playerQuery);
    const { branches } = JSON.parse(response.body);
    const branch = branches.find(candidate => candidate.id === branchId);
    return branch.topics;
};

// QUIZ-889. A topic is a lesson group, titled by a bank category.
describe('GET /api/track topics', () => {
    it('lists the topics of a branch in reading order, with their lesson counts', async () => {
        const topics = await topicsOf('vibe-coding');

        expect(topics).toHaveLength(5);
        const lessons = topics.reduce((sum, topic) => sum + topic.lessonCount, 0);
        expect(lessons).toBe(26);
    });

    it('lists the categories of a branch with no lessons, each with none', async () => {
        const topics = await topicsOf('ai-security');

        const counts = topics.map(topic => [topic.title, topic.lessonCount]);
        expect(counts).toEqual([
            ['Prompt Injection & Leakage', 0],
            ['Injection Defenses', 0],
            ['Agent & Tool Attacks', 0],
            ['Data & Memory Poisoning', 0],
            ['Model Supply Chain', 0],
            ['Hallucinated Packages', 0],
        ]);
    });

    it('counts the lessons a player completed in the topic that holds them', async () => {
        await server.app.inject({ method: 'POST', url: '/api/lessons/tool-selection/progress?player_id=topic-reader-1', payload: { completed: true } });

        const topics = await topicsOf('agentic-coding', 'topic-reader-1');

        const agentLoops = topics.find(topic => topic.title === 'Agent Loops & Tools');
        expect(agentLoops.lessonsCompleted).toBe(1);
        const completed = topics.reduce((sum, topic) => sum + topic.lessonsCompleted, 0);
        expect(completed).toBe(1);
    });
});
