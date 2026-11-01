import { describe, it, expect } from 'vitest';
import {
    aiAssistedDeveloperTrack,
    backendDeveloperTrack,
    isBuilt,
    roleTracks,
    trackById,
    trackProblems,
} from '../src/role-track.js';
import type { Branch, RoleTrack } from '../src/role-track.js';

const branch = (
    id: string,
    questionerType: string | null = 'developer',
    dependsOn: string[] = [],
): Branch => ({ id, label: id, questionerType, dependsOn });

const track = (branches: Branch[]): RoleTrack => ({ id: 'test', label: 'Test', branches });

describe('trackProblems', () => {
    it('reports nothing for a track whose branches all name a registered questioner', () => {
        expect(trackProblems(track([branch('one'), branch('two', 'concurrency', ['one'])]))).toEqual([]);
    });

    it('reports a branch naming a questioner type nothing dispatches', () => {
        const problems = trackProblems(track([branch('databases', 'databses')]));

        expect(problems).toEqual([
            'databases names questioner type databses, which no questioner answers to',
        ]);
    });

    it('accepts a branch with no bank yet, because null is not a typo', () => {
        expect(trackProblems(track([branch('databases', null)]))).toEqual([]);
    });

    it('reports a dependency on a branch outside the track', () => {
        const problems = trackProblems(track([branch('security', 'security', ['api-design'])]));

        expect(problems).toEqual([
            'security depends on api-design, which is not a branch of this track',
        ]);
    });

    it('reports a branch that depends on itself', () => {
        const problems = trackProblems(track([branch('concurrency', 'concurrency', ['concurrency'])]));

        expect(problems).toContain('concurrency depends on itself');
    });
});

describe('backendDeveloperTrack', () => {
    it('is sound', () => {
        expect(trackProblems(backendDeveloperTrack)).toEqual([]);
    });

    it('holds eleven branches, all of them built, since QUIZ-303', () => {
        expect(backendDeveloperTrack.branches).toHaveLength(11);
        expect(backendDeveloperTrack.branches.filter(isBuilt)).toHaveLength(11);
    });

    it('gives every branch a distinct id', () => {
        const ids = backendDeveloperTrack.branches.map(branch => branch.id);

        expect(new Set(ids).size).toBe(ids.length);
    });

    it('sends no two branches to the same quiz', () => {
        const types = backendDeveloperTrack.branches.filter(isBuilt).map(branch => branch.questionerType);

        expect(new Set(types).size).toBe(types.length);
    });

    it('starts from a branch that depends on nothing', () => {
        expect(backendDeveloperTrack.branches.some(branch => branch.dependsOn.length === 0)).toBe(true);
    });
});

describe('trackById', () => {
    it('finds the backend developer track', () => {
        expect(trackById('backend-developer')).toBe(backendDeveloperTrack);
    });

    it('answers undefined for a track that does not exist', () => {
        expect(trackById('astronaut')).toBeUndefined();
    });
});

describe('the AI-Assisted Developer track, E24', () => {
    it('is sound while its branches are being built', () => {
        expect(trackProblems(aiAssistedDeveloperTrack)).toEqual([]);
    });

    it('draws all twelve branches', () => {
        expect(aiAssistedDeveloperTrack.branches).toHaveLength(12);
    });

    it('starts from a branch that depends on nothing', () => {
        expect(aiAssistedDeveloperTrack.branches.some(branch => branch.dependsOn.length === 0)).toBe(true);
    });
});

describe('roleTracks', () => {
    it('holds only sound tracks', () => {
        for (const track of roleTracks) {
            expect(trackProblems(track)).toEqual([]);
        }
    });
});
