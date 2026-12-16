import { folkloreByArea, type FolkloreClaim } from './generated/folklore-claims.js';
import { aiAssistedDeveloperTrack } from './role-track.js';
import { areaOf } from './lessons/lesson-view.js';

export type FolkloreTable = Readonly<Record<string, FolkloreClaim[]>>;

/**
QUIZ-492. The folklore claims of an AI area, from the ledger. An area that
is not a branch of the AI-Assisted Developer track has none. The ledgers
record no link from a folklore claim to the claim that contradicts it, so
none is offered.
*/
export function folkloreFor(area: string, table: FolkloreTable = folkloreByArea): FolkloreClaim[] {
    const isAiArea = aiAssistedDeveloperTrack.branches.some(branch => {
        const isInArea = areaOf(branch.id) === area;
        return isInArea;
    });
    return isAiArea ? (table[area] ?? []) : [];
}
