import { REGISTERED_QUESTIONER_TYPES } from './questioners/questioner-factory.js';

/**
A role is a graph of branches, and a branch is a quiz. QUIZ-118.

Tags looked like the finer primitive and are not usable as one. They are free
strings authored per bank with no shared vocabulary, so 'Fundamentals' on the
DSA bank and on the frontend bank are unrelated, and `mastery-map.ts` keeps no
correctness for them between sittings. A branch keyed to a questionerType
reuses the player_tier store with no migration.
*/
export type Branch = {
    id: string;
    label: string;
    /**
    The quiz behind this branch, or null while no bank exists for it.
    */
    questionerType: string | null;
    /**
    Branches worth sitting before this one. Drawn as a line and not enforced:
    a player who wants to start at System Design may.
    */
    dependsOn: string[];
};

export type RoleTrack = {
    id: string;
    label: string;
    /**
    In the recommended order, which comes after every dependency. QUIZ-655.
    */
    branches: Branch[];
};

const branch = (
    id: string,
    label: string,
    questionerType: string | null,
    dependsOn: string[] = [],
): Branch => ({ id, label, questionerType, dependsOn });

/**
The first role. Every branch has a bank as of QUIZ-124 to QUIZ-127; a branch
added ahead of its bank carries a null type and renders as unbuilt.
*/
export const backendDeveloperTrack: RoleTrack = {
    id: 'backend-developer',
    label: 'Backend Developer',
    branches: [
        branch('fundamentals', 'Fundamentals', 'developer'),
        branch('agile', 'Agile & Process', 'agile'),
        branch('software-testing', 'Testing', 'software-testing', ['fundamentals']),
        branch('databases', 'Databases & SQL', 'databases', ['fundamentals']),
        branch('api-design', 'APIs & HTTP', 'api-design', ['fundamentals']),
        branch('code-quality', 'Code Quality', 'code-quality', ['fundamentals']),
        branch('concurrency', 'Concurrency', 'concurrency', ['fundamentals']),
        branch('security', 'Security', 'security', ['api-design']),
        branch('devops', 'DevOps & Deployment', 'devops', ['api-design']),
        branch('system-design', 'System Design', 'system-design', ['databases', 'api-design']),
        branch('observability', 'Observability', 'observability', ['devops']),
    ],
};

/**
The second role, E24. Each branch carries a null type until its bank is
wired, so the graph is drawn whole from the start.
*/
export const aiAssistedDeveloperTrack: RoleTrack = {
    id: 'ai-assisted-developer',
    label: 'AI-Assisted Developer',
    // QUIZ-655. The recommended order. How LLMs Work comes first, because it
    // explains why a model acts the way the later branches assume.
    branches: [
        branch('llm-fundamentals', 'How LLMs Work', 'llm-fundamentals'),
        branch('prompting', 'Prompting', 'prompting'),
        branch('context-retrieval', 'Context & Retrieval', 'context-retrieval', ['llm-fundamentals']),
        branch('llm-evaluation', 'Evaluating LLM Output', 'llm-evaluation', ['llm-fundamentals']),
        branch('ai-code-review', 'Reviewing AI-Generated Code', 'ai-code-review', ['prompting']),
        branch('ai-workflow', 'AI-Assisted Workflow', 'ai-workflow', ['prompting']),
        branch('vibe-coding', 'Vibe Coding', 'vibe-coding', ['prompting']),
        branch('llm-apis', 'Building on LLM APIs', 'llm-apis', ['llm-fundamentals']),
        branch('agentic-coding', 'Agents & Tool Use', 'agentic-coding', ['llm-apis', 'context-retrieval']),
        branch('agent-specs', 'Agent Specs & Planning', 'agent-specs', ['agentic-coding']),
        branch('ai-security', 'AI Security', 'ai-security', ['agentic-coding']),
        branch('ai-governance', 'Responsible AI', 'ai-governance', ['prompting']),
    ],
};

/**
The type of a branch whose bank does not exist yet. It stays null, not undefined:
the branch goes to the frontend as JSON, and JSON drops an undefined field.
*/
// eslint-disable-next-line unicorn/no-null -- the API contract is null, see above
const NO_BANK = null;

/**
The third role, E69. Seven branches reuse banks of the other tracks. The four
FDE branches carry a null type until their banks exist.

The first branch must be an FDE bank: `paid-branch.ts` frees a bank on every
track when it is first on any track, so a reused bank here would become free
on the AI-Assisted Developer track too.
*/
export const forwardDeploymentEngineerTrack: RoleTrack = {
    id: 'forward-deployment-engineer',
    label: 'Forward Deployment Engineer',
    branches: [
        branch('customer-discovery', 'Customer Discovery', NO_BANK),
        branch('api-design', 'APIs & HTTP', 'api-design'),
        branch('llm-apis', 'Building on LLM APIs', 'llm-apis'),
        branch('solution-scoping', 'Solution Scoping', NO_BANK, ['customer-discovery']),
        branch('systems-integration', 'Systems Integration', NO_BANK, ['api-design']),
        branch('context-retrieval', 'Context & Retrieval', 'context-retrieval', ['llm-apis']),
        branch('llm-evaluation', 'Evaluating LLM Output', 'llm-evaluation', ['llm-apis']),
        branch('agentic-coding', 'Agents & Tool Use', 'agentic-coding', ['llm-apis', 'context-retrieval']),
        branch('security', 'Security', 'security', ['systems-integration']),
        branch('observability', 'Observability', 'observability', ['systems-integration']),
        branch('pilot-delivery', 'Pilots & Handover', NO_BANK, ['solution-scoping', 'systems-integration']),
    ],
};

export const roleTracks: readonly RoleTrack[] = [backendDeveloperTrack, aiAssistedDeveloperTrack, forwardDeploymentEngineerTrack];

/**
The track with this id, or undefined. Callers answer 404 on undefined.
*/
export function trackById(id: string): RoleTrack | undefined {
    const matchingTrack = roleTracks.find(track => track.id === id);
    return matchingTrack;
}

/**
True once a branch has a bank a player can sit.
*/
export function isBuilt(branch: Branch): boolean {
    return branch.questionerType !== null;
}

/**
Every reason this track cannot be drawn, as sentences. Empty means it is
sound. A branch naming a questionerType the factory does not dispatch is the
failure worth catching: the factory falls back to the developer bank, so the
node would play the wrong quiz and look like it worked.
*/
export function trackProblems(track: RoleTrack): string[] {
    const problems: string[] = [];
    const ids = track.branches.map(branch => branch.id);

    const indexedBranches = track.branches.entries();
    for (const [position, branch] of indexedBranches) {
        const isUnknownType = branch.questionerType !== null && !REGISTERED_QUESTIONER_TYPES.includes(branch.questionerType);
        if (isUnknownType) {
            const message = `${branch.id} names questioner type ${branch.questionerType}, which no questioner answers to`;
            problems.push(message);
        }
        for (const required of branch.dependsOn) {
            if (!ids.includes(required)) {
                const message = `${branch.id} depends on ${required}, which is not a branch of this track`;
                problems.push(message);
            }
            // QUIZ-655. The array order is the recommended order the page draws.
            const requiredPosition = ids.indexOf(required);
            if (requiredPosition <= position) {continue;}
            const message = `${branch.id} comes before ${required}, which it depends on`;
            problems.push(message);
        }
        if (!branch.dependsOn.includes(branch.id)) {continue;}
        const message = `${branch.id} depends on itself`;
        problems.push(message);
    }

    return problems;
}
