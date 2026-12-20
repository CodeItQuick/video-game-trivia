import { describe, it, expect } from 'vitest';
import { isPaidArea, isPaidQuestionerType } from '../src/paid-branch.js';
import { roleTracks } from '../src/role-track.js';
import type { Branch, RoleTrack } from '../src/role-track.js';

const branchOf = (id: string, questionerType: string | null): Branch => ({ id, label: id, questionerType, dependsOn: [] });

const firstTrack: RoleTrack = {
    id: 'first',
    label: 'First',
    branches: [branchOf('free-start', 'free-bank'), branchOf('paid-later', 'paid-bank')],
};
const secondTrack: RoleTrack = {
    id: 'second',
    label: 'Second',
    branches: [branchOf('other-start', 'other-bank'), branchOf('shared-later', 'free-bank')],
};
const tracks = [firstTrack, secondTrack];

describe('isPaidQuestionerType', () => {
    it('frees the first branch of a track', () => {
        const isPaid = isPaidQuestionerType(tracks, 'free-bank');

        expect(isPaid).toBe(false);
    });

    it('charges for a later branch', () => {
        const isPaid = isPaidQuestionerType(tracks, 'paid-bank');

        expect(isPaid).toBe(true);
    });

    // QUIZ-979. A track with no branches has no first branch to free.
    it('still charges for a later branch when another track has no branches', () => {
        const emptyTrack: RoleTrack = { id: 'empty', label: 'Empty', branches: [] };

        const isPaid = isPaidQuestionerType([emptyTrack, firstTrack], 'paid-bank');

        expect(isPaid).toBe(true);
    });

    it('frees a bank that no track places', () => {
        const isPaid = isPaidQuestionerType(tracks, 'unplaced-bank');

        expect(isPaid).toBe(false);
    });

    it('frees the first AI-Assisted Developer branch', () => {
        const isPaid = isPaidQuestionerType(roleTracks, 'llm-fundamentals');

        expect(isPaid).toBe(false);
    });

    it('charges for Prompting, the second AI-Assisted Developer branch', () => {
        const isPaid = isPaidQuestionerType(roleTracks, 'prompting');

        expect(isPaid).toBe(true);
    });
});

describe('the Forward Deployment Engineer track, E69', () => {
    it('still charges for Building on LLM APIs, a reused bank it places third', () => {
        const isPaid = isPaidQuestionerType(roleTracks, 'llm-apis');

        expect(isPaid).toBe(true);
    });

    it('still charges for APIs & HTTP, a reused bank it places second', () => {
        const isPaid = isPaidQuestionerType(roleTracks, 'api-design');

        expect(isPaid).toBe(true);
    });

    // A reused bank first on this track would become free on every track (isPaidWhere).
    it.each(['context-retrieval', 'llm-evaluation', 'agentic-coding', 'security', 'observability'])('still charges for %s, a reused bank it places later', questionerType => {
        const isPaid = isPaidQuestionerType(roleTracks, questionerType);

        expect(isPaid).toBe(true);
    });

    it('frees the Customer Discovery bank, its first branch', () => {
        const isPaid = isPaidQuestionerType(roleTracks, 'customer-discovery');

        expect(isPaid).toBe(false);
    });

    it('frees the Customer Discovery lessons, its first branch', () => {
        const isPaid = isPaidArea(roleTracks, 'customer_discovery');

        expect(isPaid).toBe(false);
    });
});

describe('isPaidArea', () => {
    it('frees the lessons of a first branch', () => {
        const isPaid = isPaidArea(tracks, 'free_start');

        expect(isPaid).toBe(false);
    });

    it('charges for the lessons of a later branch', () => {
        const isPaid = isPaidArea(tracks, 'paid_later');

        expect(isPaid).toBe(true);
    });

    it('frees an area that no track places', () => {
        const isPaid = isPaidArea(tracks, 'unplaced_area');

        expect(isPaid).toBe(false);
    });
});
