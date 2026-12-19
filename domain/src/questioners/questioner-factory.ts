import { IQuestioner } from './questioner-interface.js';
import { Questioner } from './questioner.js';
import { MBTIQuestioner } from './mbti-questioner.js';
import { SystemDesignQuestioner } from './system-design-questioner.js';
import { DevOpsQuestioner } from './devops-questioner.js';
import { AgileQuestioner } from './agile-questioner.js';
import { SecurityQuestioner } from './security-questioner.js';
import { FrontendQuestioner } from './frontend-questioner.js';
import { CodeQualityQuestioner } from './code-quality-questioner.js';
import { SoftwareTestingQuestioner } from './software-testing-questioner.js';
import { WorkStyleQuestioner } from './work-style-questioner.js';
import { LeadershipQuestioner } from './leadership-questioner.js';
import { FolkloreQuestioner } from './folklore-questioner.js';
import { GradeTheClaimQuestioner } from './grade-the-claim-questioner.js';
import { DatabasesQuestioner } from './databases-questioner.js';
import { ApiDesignQuestioner } from './api-design-questioner.js';
import { ConcurrencyQuestioner } from './concurrency-questioner.js';
import { ObservabilityQuestioner } from './observability-questioner.js';
import { LLMFundamentalsQuestioner } from './llm-fundamentals-questioner.js';
import { AIWorkflowQuestioner } from './ai-workflow-questioner.js';
import { PromptingQuestioner } from './prompting-questioner.js';
import { ContextRetrievalQuestioner } from './context-retrieval-questioner.js';
import { LLMEvaluationQuestioner } from './llm-evaluation-questioner.js';
import { LLMApisQuestioner } from './llm-apis-questioner.js';
import { AICodeReviewQuestioner } from './ai-code-review-questioner.js';
import { AIGovernanceQuestioner } from './ai-governance-questioner.js';
import { AgenticCodingQuestioner } from './agentic-coding-questioner.js';
import { VibeCodingQuestioner } from './vibe-coding-questioner.js';
import { AgentSpecsQuestioner } from './agent-specs-questioner.js';
import { PilotDeliveryQuestioner } from './pilot-delivery-questioner.js';
import { SolutionScopingQuestioner } from './solution-scoping-questioner.js';
import { CustomerDiscoveryQuestioner } from './customer-discovery-questioner.js';
import { SystemsIntegrationQuestioner } from './systems-integration-questioner.js';
import { AISecurityQuestioner } from './ai-security-questioner.js';
// QUIZ-132. This and `role-track.js` import each other: the track names the
// types the factory dispatches, and the factory builds a sitting out of the
// track's branches. Both uses sit inside function bodies, so neither runs while
// the modules are still loading.
import { RoleTrackQuestioner } from './role-track-questioner.js';
import { aiAssistedDeveloperTrack, backendDeveloperTrack, forwardDeploymentEngineerTrack, isBuilt, type RoleTrack } from '../role-track.js';

// Constructors rather than instances, so a bank is only loaded when a sitting
// asks for it. An unlisted type still falls through to the developer bank, and
// QUIZ-118 needs the list itself to catch a role branch that names a type
// nothing here dispatches.
const QUESTIONERS: Record<string, () => IQuestioner> = {
    'developer': () => new Questioner(),
    'mbti': () => new MBTIQuestioner(),
    'system-design': () => new SystemDesignQuestioner(),
    'devops': () => new DevOpsQuestioner(),
    'agile': () => new AgileQuestioner(),
    'security': () => new SecurityQuestioner(),
    'frontend': () => new FrontendQuestioner(),
    'code-quality': () => new CodeQualityQuestioner(),
    'software-testing': () => new SoftwareTestingQuestioner(),
    'work-style': () => new WorkStyleQuestioner(),
    'leadership': () => new LeadershipQuestioner(),
    'folklore': () => new FolkloreQuestioner(),
    'grade-the-claim': () => new GradeTheClaimQuestioner(),
    'databases': () => new DatabasesQuestioner(),
    'api-design': () => new ApiDesignQuestioner(),
    'concurrency': () => new ConcurrencyQuestioner(),
    'observability': () => new ObservabilityQuestioner(),
    'llm-fundamentals': () => new LLMFundamentalsQuestioner(),
    'ai-workflow': () => new AIWorkflowQuestioner(),
    'prompting': () => new PromptingQuestioner(),
    'context-retrieval': () => new ContextRetrievalQuestioner(),
    'llm-evaluation': () => new LLMEvaluationQuestioner(),
    'llm-apis': () => new LLMApisQuestioner(),
    'ai-code-review': () => new AICodeReviewQuestioner(),
    'ai-governance': () => new AIGovernanceQuestioner(),
    'agentic-coding': () => new AgenticCodingQuestioner(),
    'ai-security': () => new AISecurityQuestioner(),
    'vibe-coding': () => new VibeCodingQuestioner(),
    'agent-specs': () => new AgentSpecsQuestioner(),
    'pilot-delivery': () => new PilotDeliveryQuestioner(),
    'solution-scoping': () => new SolutionScopingQuestioner(),
    'customer-discovery': () => new CustomerDiscoveryQuestioner(),
    'systems-integration': () => new SystemsIntegrationQuestioner(),
    // QUIZ-132. A role test is keyed by its track id.
    'backend-developer': () => roleTest(backendDeveloperTrack),
    'ai-assisted-developer': () => roleTest(aiAssistedDeveloperTrack),
    'forward-deployment-engineer': () => roleTest(forwardDeploymentEngineerTrack),
};

/**
Ten questions across the whole role, built from the branches that have a
bank. A branch added without one is skipped rather than dispatched to the
developer fallback.
*/
function roleTest(track: RoleTrack): IQuestioner {
    const built = track.branches.filter(isBuilt);
    const branchQuestioners = built.map(branch => {
        const questionerType = branch.questionerType!;
        const questioner = QuestionerFactory.create(questionerType);
        return { questionerType, questioner };
    });
    const roleTrackQuestioner = new RoleTrackQuestioner(branchQuestioners);
    return roleTrackQuestioner;
}

/**
Every type the factory answers with something other than the fallback.

`create` cannot report a miss, because the fallback is a real quiz: a typo
plays developer questions and looks like it worked. Anything that needs to
know whether a type exists asks this instead.
*/
export const REGISTERED_QUESTIONER_TYPES: readonly string[] = Object.keys(QUESTIONERS);

export const QuestionerFactory = {
    create(questionerType: string): IQuestioner {
        const make = QUESTIONERS[questionerType];
        if (!make) {
            const fallbackQuestioner = new Questioner();
            return fallbackQuestioner;
        }
        const questioner = make();
        return questioner;
    },
};
