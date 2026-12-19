import { describe, it, expect } from 'vitest';
import {
    aiAssistedDeveloperTrack,
    backendDeveloperTrack,
    forwardDeploymentEngineerTrack,
    isBuilt,
    roleTracks,
    trackById,
    trackProblems,
} from '../src/role-track.js';
import type { Branch, RoleTrack } from '../src/role-track.js';
import { branchWithNoBank } from './fixtures/role-track.json';

const branchOf = (
    id: string,
    questionerType: string | null = 'developer',
    dependsOn: string[] = [],
): Branch => ({ id, label: id, questionerType, dependsOn });

const trackWith = (branches: Branch[]): RoleTrack => ({ id: 'test', label: 'Test', branches });

describe('trackProblems', () => {
    it('reports nothing for a track whose branches all name a registered questioner', () => {
        const branches = [branchOf('one'), branchOf('two', 'concurrency', ['one'])];
        const track = trackWith(branches);
        const problems = trackProblems(track);

        expect(problems).toEqual([]);
    });

    it('reports a branch naming a questioner type nothing dispatches', () => {
        const branches = [branchOf('databases', 'databses')];
        const track = trackWith(branches);
        const problems = trackProblems(track);

        expect(problems).toEqual([
            'databases names questioner type databses, which no questioner answers to',
        ]);
    });

    it('accepts a branch with no bank yet, because null is not a typo', () => {
        const track = trackWith([branchWithNoBank]);
        const problems = trackProblems(track);

        expect(problems).toEqual([]);
    });

    it('reports a dependency on a branch outside the track', () => {
        const branches = [branchOf('security', 'security', ['api-design'])];
        const track = trackWith(branches);
        const problems = trackProblems(track);

        expect(problems).toEqual([
            'security depends on api-design, which is not a branch of this track',
        ]);
    });

    it('reports a branch that depends on itself', () => {
        const branches = [branchOf('concurrency', 'concurrency', ['concurrency'])];
        const track = trackWith(branches);
        const problems = trackProblems(track);

        expect(problems).toContain('concurrency depends on itself');
    });

    // QUIZ-655. The page draws the branches in array order.
    it('reports a branch that comes before a branch it depends on', () => {
        const branches = [branchOf('security', 'security', ['api-design']), branchOf('api-design')];
        const track = trackWith(branches);
        const problems = trackProblems(track);

        expect(problems).toEqual(['security comes before api-design, which it depends on']);
    });
});

describe('backendDeveloperTrack', () => {
    it('is sound', () => {
        const problems = trackProblems(backendDeveloperTrack);

        expect(problems).toEqual([]);
    });

    it('holds eleven branches, all of them built, since QUIZ-303', () => {
        const builtBranches = backendDeveloperTrack.branches.filter(isBuilt);

        expect(backendDeveloperTrack.branches).toHaveLength(11);
        expect(builtBranches).toHaveLength(11);
    });

    it('gives every branch a distinct id', () => {
        const ids = backendDeveloperTrack.branches.map(branch => branch.id);

        const distinctIdCount = new Set(ids).size;

        expect(distinctIdCount).toBe(ids.length);
    });

    it('sends no two branches to the same quiz', () => {
        const builtBranches = backendDeveloperTrack.branches.filter(isBuilt);
        const types = builtBranches.map(branch => branch.questionerType);

        const distinctTypeCount = new Set(types).size;

        expect(distinctTypeCount).toBe(types.length);
    });

    it('starts from a branch that depends on nothing', () => {
        const roots = backendDeveloperTrack.branches.filter(branch => branch.dependsOn.length === 0);

        // src/role-track.ts backendDeveloperTrack: two branches list no dependsOn.
        const rootIds = roots.map(branch => branch.id);
        expect(rootIds).toEqual(['fundamentals', 'agile']);
    });
});

describe('trackById', () => {
    it('finds the backend developer track', () => {
        const track = trackById('backend-developer');

        expect(track).toBe(backendDeveloperTrack);
    });

    it('answers undefined for a track that does not exist', () => {
        const track = trackById('astronaut');

        expect(track).toBeUndefined();
    });
});

describe('the AI-Assisted Developer track, E24', () => {
    it('is sound while its branches are being built', () => {
        const problems = trackProblems(aiAssistedDeveloperTrack);

        expect(problems).toEqual([]);
    });

    it('draws all twelve branches', () => {
        expect(aiAssistedDeveloperTrack.branches).toHaveLength(12);
    });

    it('starts from a branch that depends on nothing', () => {
        const roots = aiAssistedDeveloperTrack.branches.filter(branch => branch.dependsOn.length === 0);

        // src/role-track.ts aiAssistedDeveloperTrack: two branches list no dependsOn.
        const rootIds = roots.map(branch => branch.id);
        expect(rootIds).toEqual(['llm-fundamentals', 'prompting']);
    });

    it('holds its branches in the QUIZ-655 recommended order', () => {
        const branchIds = aiAssistedDeveloperTrack.branches.map(branch => branch.id);

        expect(branchIds).toEqual([
            'llm-fundamentals',
            'prompting',
            'context-retrieval',
            'llm-evaluation',
            'ai-code-review',
            'ai-workflow',
            'vibe-coding',
            'llm-apis',
            'agentic-coding',
            'agent-specs',
            'ai-security',
            'ai-governance',
        ]);
    });
});

describe('the Forward Deployment Engineer track, E69', () => {
    it('is sound while its branches are being built', () => {
        const problems = trackProblems(forwardDeploymentEngineerTrack);

        expect(problems).toEqual([]);
    });

    it('holds its branches in the recommended order', () => {
        const branchIds = forwardDeploymentEngineerTrack.branches.map(branch => branch.id);

        expect(branchIds).toEqual([
            'customer-discovery',
            'api-design',
            'llm-apis',
            'solution-scoping',
            'systems-integration',
            'context-retrieval',
            'llm-evaluation',
            'agentic-coding',
            'security',
            'observability',
            'pilot-delivery',
        ]);
    });

    it('leaves the four FDE branches unbuilt until their banks exist', () => {
        const unbuilt = forwardDeploymentEngineerTrack.branches.filter(branch => !isBuilt(branch));

        const unbuiltIds = unbuilt.map(branch => branch.id);
        expect(unbuiltIds).toEqual(['customer-discovery', 'solution-scoping', 'systems-integration', 'pilot-delivery']);
    });

    it('is found by its id', () => {
        const track = trackById('forward-deployment-engineer');

        expect(track).toBe(forwardDeploymentEngineerTrack);
    });
});

describe('roleTracks', () => {
    it('holds only sound tracks', () => {
        const problemsByTrack = roleTracks.map(track => trackProblems(track));
        const noProblemsByTrack = roleTracks.map(() => []);

        expect(problemsByTrack).toEqual(noProblemsByTrack);
    });
});
