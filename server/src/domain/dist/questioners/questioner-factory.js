"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionerFactory = exports.REGISTERED_QUESTIONER_TYPES = void 0;
const questioner_js_1 = require("./questioner.js");
const mbti_questioner_js_1 = require("./mbti-questioner.js");
const system_design_questioner_js_1 = require("./system-design-questioner.js");
const devops_questioner_js_1 = require("./devops-questioner.js");
const agile_questioner_js_1 = require("./agile-questioner.js");
const security_questioner_js_1 = require("./security-questioner.js");
const frontend_questioner_js_1 = require("./frontend-questioner.js");
const code_quality_questioner_js_1 = require("./code-quality-questioner.js");
const software_testing_questioner_js_1 = require("./software-testing-questioner.js");
const work_style_questioner_js_1 = require("./work-style-questioner.js");
const leadership_questioner_js_1 = require("./leadership-questioner.js");
const folklore_questioner_js_1 = require("./folklore-questioner.js");
const grade_the_claim_questioner_js_1 = require("./grade-the-claim-questioner.js");
const databases_questioner_js_1 = require("./databases-questioner.js");
const api_design_questioner_js_1 = require("./api-design-questioner.js");
const concurrency_questioner_js_1 = require("./concurrency-questioner.js");
const observability_questioner_js_1 = require("./observability-questioner.js");
const llm_fundamentals_questioner_js_1 = require("./llm-fundamentals-questioner.js");
const ai_workflow_questioner_js_1 = require("./ai-workflow-questioner.js");
const prompting_questioner_js_1 = require("./prompting-questioner.js");
const context_retrieval_questioner_js_1 = require("./context-retrieval-questioner.js");
const llm_evaluation_questioner_js_1 = require("./llm-evaluation-questioner.js");
const llm_apis_questioner_js_1 = require("./llm-apis-questioner.js");
const ai_code_review_questioner_js_1 = require("./ai-code-review-questioner.js");
const ai_governance_questioner_js_1 = require("./ai-governance-questioner.js");
const agentic_coding_questioner_js_1 = require("./agentic-coding-questioner.js");
const vibe_coding_questioner_js_1 = require("./vibe-coding-questioner.js");
const agent_specs_questioner_js_1 = require("./agent-specs-questioner.js");
const pilot_delivery_questioner_js_1 = require("./pilot-delivery-questioner.js");
const solution_scoping_questioner_js_1 = require("./solution-scoping-questioner.js");
const customer_discovery_questioner_js_1 = require("./customer-discovery-questioner.js");
const systems_integration_questioner_js_1 = require("./systems-integration-questioner.js");
const ai_security_questioner_js_1 = require("./ai-security-questioner.js");
// QUIZ-132. This and `role-track.js` import each other: the track names the
// types the factory dispatches, and the factory builds a sitting out of the
// track's branches. Both uses sit inside function bodies, so neither runs while
// the modules are still loading.
const role_track_questioner_js_1 = require("./role-track-questioner.js");
const role_track_js_1 = require("../role-track.js");
// Constructors rather than instances, so a bank is only loaded when a sitting
// asks for it. An unlisted type still falls through to the developer bank, and
// QUIZ-118 needs the list itself to catch a role branch that names a type
// nothing here dispatches.
const QUESTIONERS = {
    'developer': () => new questioner_js_1.Questioner(),
    'mbti': () => new mbti_questioner_js_1.MBTIQuestioner(),
    'system-design': () => new system_design_questioner_js_1.SystemDesignQuestioner(),
    'devops': () => new devops_questioner_js_1.DevOpsQuestioner(),
    'agile': () => new agile_questioner_js_1.AgileQuestioner(),
    'security': () => new security_questioner_js_1.SecurityQuestioner(),
    'frontend': () => new frontend_questioner_js_1.FrontendQuestioner(),
    'code-quality': () => new code_quality_questioner_js_1.CodeQualityQuestioner(),
    'software-testing': () => new software_testing_questioner_js_1.SoftwareTestingQuestioner(),
    'work-style': () => new work_style_questioner_js_1.WorkStyleQuestioner(),
    'leadership': () => new leadership_questioner_js_1.LeadershipQuestioner(),
    'folklore': () => new folklore_questioner_js_1.FolkloreQuestioner(),
    'grade-the-claim': () => new grade_the_claim_questioner_js_1.GradeTheClaimQuestioner(),
    'databases': () => new databases_questioner_js_1.DatabasesQuestioner(),
    'api-design': () => new api_design_questioner_js_1.ApiDesignQuestioner(),
    'concurrency': () => new concurrency_questioner_js_1.ConcurrencyQuestioner(),
    'observability': () => new observability_questioner_js_1.ObservabilityQuestioner(),
    'llm-fundamentals': () => new llm_fundamentals_questioner_js_1.LLMFundamentalsQuestioner(),
    'ai-workflow': () => new ai_workflow_questioner_js_1.AIWorkflowQuestioner(),
    'prompting': () => new prompting_questioner_js_1.PromptingQuestioner(),
    'context-retrieval': () => new context_retrieval_questioner_js_1.ContextRetrievalQuestioner(),
    'llm-evaluation': () => new llm_evaluation_questioner_js_1.LLMEvaluationQuestioner(),
    'llm-apis': () => new llm_apis_questioner_js_1.LLMApisQuestioner(),
    'ai-code-review': () => new ai_code_review_questioner_js_1.AICodeReviewQuestioner(),
    'ai-governance': () => new ai_governance_questioner_js_1.AIGovernanceQuestioner(),
    'agentic-coding': () => new agentic_coding_questioner_js_1.AgenticCodingQuestioner(),
    'ai-security': () => new ai_security_questioner_js_1.AISecurityQuestioner(),
    'vibe-coding': () => new vibe_coding_questioner_js_1.VibeCodingQuestioner(),
    'agent-specs': () => new agent_specs_questioner_js_1.AgentSpecsQuestioner(),
    'pilot-delivery': () => new pilot_delivery_questioner_js_1.PilotDeliveryQuestioner(),
    'solution-scoping': () => new solution_scoping_questioner_js_1.SolutionScopingQuestioner(),
    'customer-discovery': () => new customer_discovery_questioner_js_1.CustomerDiscoveryQuestioner(),
    'systems-integration': () => new systems_integration_questioner_js_1.SystemsIntegrationQuestioner(),
    // QUIZ-132. A role test is keyed by its track id.
    'backend-developer': () => roleTest(role_track_js_1.backendDeveloperTrack),
    'ai-assisted-developer': () => roleTest(role_track_js_1.aiAssistedDeveloperTrack),
    'forward-deployment-engineer': () => roleTest(role_track_js_1.forwardDeploymentEngineerTrack),
};
/**
Ten questions across the whole role, built from the branches that have a
bank. A branch added without one is skipped rather than dispatched to the
developer fallback.
*/
function roleTest(track) {
    const built = track.branches.filter(role_track_js_1.isBuilt);
    const branchQuestioners = built.map(branch => {
        const questionerType = branch.questionerType;
        const questioner = exports.QuestionerFactory.create(questionerType);
        return { questionerType, questioner };
    });
    const roleTrackQuestioner = new role_track_questioner_js_1.RoleTrackQuestioner(branchQuestioners);
    return roleTrackQuestioner;
}
/**
Every type the factory answers with something other than the fallback.

`create` cannot report a miss, because the fallback is a real quiz: a typo
plays developer questions and looks like it worked. Anything that needs to
know whether a type exists asks this instead.
*/
exports.REGISTERED_QUESTIONER_TYPES = Object.keys(QUESTIONERS);
exports.QuestionerFactory = {
    create(questionerType) {
        const make = QUESTIONERS[questionerType];
        if (!make) {
            const fallbackQuestioner = new questioner_js_1.Questioner();
            return fallbackQuestioner;
        }
        const questioner = make();
        return questioner;
    },
};
