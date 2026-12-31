"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lessonGroups = void 0;
const agentic_coding_categories_js_1 = require("../agentic-coding-questions/agentic-coding-categories.js");
const context_retrieval_categories_js_1 = require("../context-retrieval-questions/context-retrieval-categories.js");
const llm_evaluation_categories_js_1 = require("../llm-evaluation-questions/llm-evaluation-categories.js");
const llm_fundamentals_categories_js_1 = require("../llm-fundamentals-questions/llm-fundamentals-categories.js");
const prompting_categories_js_1 = require("../prompting-questions/prompting-categories.js");
const vibe_coding_categories_js_1 = require("../vibe-coding-questions/vibe-coding-categories.js");
const agent_specs_categories_js_1 = require("../agent-specs-questions/agent-specs-categories.js");
const llm_apis_categories_js_1 = require("../llm-apis-questions/llm-apis-categories.js");
const ai_workflow_categories_js_1 = require("../ai-workflow-questions/ai-workflow-categories.js");
const ai_security_categories_js_1 = require("../ai-security-questions/ai-security-categories.js");
const ai_code_review_categories_js_1 = require("../ai-code-review-questions/ai-code-review-categories.js");
const promptingGroup = (title, lessonIds) => ({ title, lessonIds });
const agenticGroup = (title, lessonIds) => ({ title, lessonIds });
const evaluationGroup = (title, lessonIds) => ({ title, lessonIds });
const [loopsTools, verificationBenchmarks, guardrailsPermissions, contextMemory, delegationOversight, multiAgent] = agentic_coding_categories_js_1.AGENTIC_CODING_CATEGORIES;
const [chainOfThought, formatWording, instructionsExamples, personasTone, multiTurn, techniqueChoice] = prompting_categories_js_1.PROMPTING_CATEGORIES;
const [judgeBias, judgeValidation, repeatability, contamination, benchmarkValidity, buildingEvalSets] = llm_evaluation_categories_js_1.LLM_EVALUATION_CATEGORIES;
const fundamentalsGroup = (title, lessonIds) => ({ title, lessonIds });
const [samplingReproducibility, tokensTraining, hallucinationFabrication, confidenceCalibration, selfCorrectionSycophancy, modelVersionsScale] = llm_fundamentals_categories_js_1.LLM_FUNDAMENTALS_CATEGORIES;
const retrievalGroup = (title, lessonIds) => ({ title, lessonIds });
const [groundingSources, searchRanking, chunkingPreparation, contextSelection, longContextPlacement, codeRepositoryContext] = context_retrieval_categories_js_1.CONTEXT_RETRIEVAL_CATEGORIES;
const vibeGroup = (title, lessonIds) => ({ title, lessonIds });
const [buildersSkills, wholeAppGeneration, checkingUnreadCode, iterationRepair, prototypeProduction] = vibe_coding_categories_js_1.VIBE_CODING_CATEGORIES;
const specsGroup = (title, lessonIds) => ({ title, lessonIds });
const [specContentStructure, gapsClarification, plansDecomposition, acceptanceCriteriaTests, draftingReviewingSpecs, specDrivenWorkflow] = agent_specs_categories_js_1.AGENT_SPECS_CATEGORIES;
const apisGroup = (title, lessonIds) => ({ title, lessonIds });
const [toolCallingSelection, structuredOutputSchemas, cachingReuse, costModelSelection, latencyStreaming, failuresMaintenance] = llm_apis_categories_js_1.LLM_APIS_CATEGORIES;
const workflowGroup = (title, lessonIds) => ({ title, lessonIds });
const [productivityMeasurement, taskSettingFit, learningSkillFormation, comprehensionOnboarding, workloadReliance] = ai_workflow_categories_js_1.AI_WORKFLOW_CATEGORIES;
const reviewGroup = (title, lessonIds) => ({ title, lessonIds });
const [generatedCodeDefects, verificationTests, humanReview, trustAcceptance, aiReviewers, pullRequestOutcomes] = ai_code_review_categories_js_1.AI_CODE_REVIEW_CATEGORIES;
const securityGroup = (title, lessonIds) => ({ title, lessonIds });
const [, injectionDefenses] = ai_security_categories_js_1.AI_SECURITY_CATEGORIES;
exports.lessonGroups = {
    agentic_coding: [
        agenticGroup(loopsTools, [
            'what-drives-agent-result', 'why-agents-fail', 'tool-selection', 'tool-returns-and-server-claims',
            'agent-loop-cost',
        ]),
        agenticGroup(contextMemory, [
            'what-a-rule-file-does', 'rules-fade-inside-a-session', 'what-agent-memory-keeps',
            'how-agents-use-skills',
        ]),
        agenticGroup(delegationOversight, [
            'step-by-step-or-all-at-once', 'later-turn-breaks', 'who-catches-the-misalignment',
            'checking-a-plan-and-stepping-in', 'recovering-a-run-that-drifted',
        ]),
        agenticGroup(verificationBenchmarks, [
            'what-a-benchmark-score-hides', 'auditing-an-agent-benchmark', 'how-agents-game-their-verifier',
            'when-an-agent-says-it-is-done',
        ]),
        agenticGroup(guardrailsPermissions, [
            'how-often-agents-act-unsafely', 'enforce-it-do-not-ask-for-it', 'monitors-confinement-and-their-cost',
            'what-an-approval-covers',
        ]),
        agenticGroup(multiAgent, [
            'group-of-agents', 'when-a-team-of-agents-helps', 'parallel-agents-in-one-repository',
            'what-orchestration-costs',
        ]),
    ],
    prompting: [
        promptingGroup(formatWording, [
            'how-much-format-moves-a-model', 'same-request-different-words', 'what-sensitivity-does-to-a-score',
            'making-a-prompt-less-fragile', 'wording-and-structure-that-help',
        ]),
        promptingGroup(instructionsExamples, [
            'choosing-few-shot-examples', 'what-examples-teach', 'how-many-examples', 'how-many-rules-a-prompt-holds',
            'specific-is-not-the-same-as-long', 'prompts-for-code',
        ]),
        promptingGroup(personasTone, [
            'what-an-expert-persona-does', 'when-a-persona-hurts', 'persona-wording-and-simulated-people',
            'politeness-and-tone', 'emotion-tips-and-threats', 'pressure-and-authority',
        ]),
        promptingGroup(chainOfThought, [
            'when-chain-of-thought-helps', 'asking-a-modern-model-to-reason', 'what-inside-a-chain-matters',
            'sampling-many-chains', 'is-the-stated-reason-the-real-reason', 'can-training-make-reasoning-faithful',
            'reading-a-models-reasoning',
        ]),
        promptingGroup(multiTurn, [
            'lost-across-turns', 'instructions-fade-over-turns', 'feedback-topics-and-stale-requirements',
            'agent-drift-over-long-runs', 'retrieval-handoffs-and-branches',
        ]),
        promptingGroup(techniqueChoice, [
            'prompting-techniques-age', 'prompts-do-not-travel-between-models', 'a-model-upgrade-breaks-prompts',
            'prompting-or-fine-tuning', 'machine-written-prompts', 'what-makes-someone-good-at-prompting',
        ]),
    ],
    llm_evaluation: [
        evaluationGroup(judgeBias, [
            'order-template-and-baseline',
            'surface-over-substance',
            'what-a-judge-knows-about-the-author',
            'fixes-for-judge-bias',
        ]),
        evaluationGroup(judgeValidation, [
            'a-judge-or-an-overlap-metric',
            'a-judge-against-human-labels',
            'can-a-judge-grade-correctness',
            'when-judges-agree-with-each-other',
        ]),
        evaluationGroup(repeatability, [
            'same-input-different-result',
            'what-a-pass-rate-counts',
            'how-to-rank-close-models',
            'the-model-changes-under-its-name',
        ]),
        evaluationGroup(contamination, [
            'how-test-items-leak-into-training',
            'what-contamination-does-to-a-score',
            'how-to-detect-a-leak-in-a-trained-model',
            'fresh-and-rewritten-test-items',
        ]),
        evaluationGroup(benchmarkValidity, [
            'what-a-benchmark-measures',
            'what-a-reported-gap-says',
            'errors-in-the-answer-key',
            'arena-leaderboards',
        ]),
        evaluationGroup(buildingEvalSets, [
            'how-teams-evaluate-today',
            'criteria-and-reference-labels',
            'where-the-items-come-from',
            'how-many-items-and-how-sure',
        ]),
    ],
    llm_fundamentals: [
        fundamentalsGroup(samplingReproducibility, [
            'what-temperature-changes',
            'temperature-zero-still-varies',
            'one-run-is-one-draw',
            'many-attempts-and-a-way-to-pick',
            'choosing-each-token',
        ]),
        fundamentalsGroup(tokensTraining, [
            'how-text-becomes-tokens',
            'likely-text-over-right-text',
            'how-often-a-fact-was-seen',
            'a-is-b-but-not-b-is-a',
            'memorized-or-generalized',
        ]),
        fundamentalsGroup(hallucinationFabrication, [
            'packages-that-do-not-exist',
            'code-for-an-old-api',
            'apis-your-project-does-not-have',
            'saying-i-do-not-know',
            'references-that-do-not-exist',
            'what-the-reader-believes',
        ]),
        fundamentalsGroup(confidenceCalibration, [
            'how-sure-a-model-says-it-is',
            'probabilities-or-words',
            'better-signals-of-confidence',
        ]),
        fundamentalsGroup(selfCorrectionSycophancy, [
            'checking-its-own-work',
            'where-agreement-comes-from',
            'pushback-across-turns',
            'what-makes-a-model-give-way',
            'debating-models',
        ]),
        fundamentalsGroup(modelVersionsScale, [
            'the-same-name-a-different-model',
            'abilities-that-seem-to-jump',
            'bigger-is-not-better-at-everything',
            'how-long-to-let-it-think',
            'where-reasoning-models-break',
        ]),
    ],
    context_retrieval: [
        // E54: each batch adds its lesson ids under its own ticket line, so parallel batches merge apart.
        retrievalGroup(groundingSources, [
            // QUIZ-766
            'what-retrieval-buys',
            'fewer-made-up-answers-not-none',
            'when-retrieval-makes-it-worse',
            // QUIZ-767
            'when-the-sources-cannot-answer',
            'citations-that-do-not-back-the-answer',
            'checking-the-citations',
            // QUIZ-768
            'how-to-judge-a-retrieval-system',
        ]),
        retrievalGroup(searchRanking, [
            // QUIZ-768
            'keyword-search-as-the-baseline',
            'keyword-and-dense-together',
            // QUIZ-769
            'where-retrieval-effort-pays',
            'what-an-embedding-misses',
            'the-limit-of-one-vector',
            // QUIZ-770
            'the-index-sets-speed-not-quality',
            'reading-a-vector-search-benchmark',
        ]),
        retrievalGroup(chunkingPreparation, [
            // QUIZ-770
            'preparation-before-the-chunker',
            // QUIZ-771
            'no-best-chunk-size',
            'chunking-moves-the-score',
            'splits-that-follow-structure',
            // QUIZ-772
            'is-semantic-chunking-worth-it',
            'what-each-chunk-carries',
        ]),
        retrievalGroup(contextSelection, [
            // QUIZ-772
            'more-passages-then-worse-answers',
            // QUIZ-773
            'near-misses-hurt-most',
            'fewer-tokens-better-answers',
            'compressing-what-you-retrieved',
            // QUIZ-774
            'duplicates-and-diversity',
            'retrieve-less-attach-less',
        ]),
        retrievalGroup(longContextPlacement, [
            // QUIZ-774
            'lost-in-the-middle',
            // QUIZ-775
            'the-advertised-window-and-the-real-one',
            'placement-in-a-real-pipeline',
            'what-a-needle-test-misses',
            // QUIZ-776
            'long-context-or-retrieval',
            'what-long-context-costs',
        ]),
        retrievalGroup(codeRepositoryContext, [
            // QUIZ-776
            'context-from-the-rest-of-the-repository',
            // QUIZ-777
            'the-whole-repository-is-too-much',
            'structure-over-similar-code',
            // QUIZ-778
            'cutting-and-ordering-code-context',
            'documentation-for-an-unfamiliar-library',
        ]),
    ],
    vibe_coding: [
        vibeGroup(buildersSkills, [
            'who-vibe-codes',
            'programming-knowledge-still-counts',
            'saying-what-you-want',
            'what-predicts-skill-with-the-tools',
            'who-leads-the-build',
        ]),
        vibeGroup(wholeAppGeneration, [
            'a-whole-app-from-a-spec',
            'benchmark-scores-do-not-carry-over',
            'a-frontend-over-an-empty-backend',
            'extending-code-versus-building-it',
            'it-builds-but-does-it-do-the-job',
            'what-a-working-build-needs',
        ]),
        vibeGroup(checkingUnreadCode, [
            'checking-by-running-the-app',
            'cannot-read-cannot-check',
            'silent-failures',
            'checking-without-reading-the-code',
            'handing-the-check-to-a-tool',
        ]),
        vibeGroup(iterationRepair, [
            'a-loop-not-one-prompt',
            'when-re-prompting-stops-working',
            'explaining-the-error',
            'fixing-it-or-asking-again',
            'where-the-waiting-sits',
        ]),
        vibeGroup(prototypeProduction, [
            'where-the-evidence-stops',
            'the-production-readiness-cliff',
            'non-coders-past-the-prototype',
            'what-fails-on-the-way-live',
            'accessibility-of-generated-apps',
        ]),
    ],
    agent_specs: [
        specsGroup(specContentStructure, [
            'what-an-issue-needs-for-an-agent',
            'the-shape-of-a-spec',
            'the-right-detail-not-more-detail',
            'generic-and-specific-quality-instructions',
            'security-starts-with-a-clear-task',
            'constraints-a-spec-can-carry',
        ]),
        specsGroup(gapsClarification, [
            'agents-rarely-ask',
            'a-gap-becomes-a-silent-guess',
            'consistent-output-is-not-a-clear-task',
            'when-asking-pays-off',
            'which-questions-to-ask',
            'from-questions-to-a-requirements-document',
        ]),
        specsGroup(plansDecomposition, [
            'planning-before-the-code',
            'a-plan-the-agent-does-not-follow',
            'a-bad-plan-is-worse-than-none',
            'fixed-plans-and-plans-that-adapt',
            'planning-a-whole-repository',
        ]),
        specsGroup(acceptanceCriteriaTests, [
            'tests-written-apart-from-the-code',
            'telling-the-agent-to-write-tests',
            'the-regression-suite-as-done',
            'tests-as-the-specification',
            'formal-contracts-in-the-spec',
            'gherkin-scenarios-as-acceptance-criteria',
        ]),
        specsGroup(draftingReviewingSpecs, [
            'a-model-writing-its-own-spec',
            'reviewing-a-requirements-document',
            'checking-user-stories',
            'drafting-requirements-with-a-model',
            'eliciting-requirements-with-a-model',
            'from-requirements-to-formal-logic',
        ]),
        specsGroup(specDrivenWorkflow, [
            'how-experienced-developers-use-specs',
            'spec-first-moves-the-effort',
            'the-model-behind-the-spec',
            'one-spec-two-agents',
            'when-the-spec-and-the-code-drift',
            'what-spec-driven-tools-deliver',
        ]),
    ],
    llm_apis: [
        apisGroup(toolCallingSelection, [
            'fewer-tools-in-front-of-the-model',
            'what-makes-one-call-harder',
            'calls-that-depend-on-calls',
            'getting-the-arguments-right',
            'when-a-tool-call-goes-wrong',
            'how-the-call-is-made',
        ]),
        apisGroup(structuredOutputSchemas, [
            'the-format-tax',
            'reason-first-format-second',
            'the-same-format-on-another-model',
            'a-valid-output-can-be-wrong',
            'what-constrained-decoding-fixes',
            'the-schema-is-a-prompt-too',
            'picking-an-output-format',
            'the-speed-and-repair-of-structured-output',
        ]),
        apisGroup(cachingReuse, [
            'prompt-caching-at-the-provider',
            'what-breaks-a-prefix-cache-hit',
            'cache-memory-and-eviction',
            'how-much-traffic-repeats',
            'when-a-semantic-cache-is-wrong',
            'choosing-the-similarity-model',
            'caches-that-match-more',
        ]),
        apisGroup(costModelSelection, [
            'routing-between-cheap-and-expensive-models',
            'what-a-router-decides-on',
            'routers-that-fall-short',
            'a-small-model-with-more-tries',
            'is-the-bigger-model-better',
            'how-much-reasoning-to-pay-for',
            'batching-the-work',
        ]),
        apisGroup(latencyStreaming, [
            'how-the-wait-feels',
            'output-tokens-set-the-time',
            'where-the-server-wait-comes-from',
            'the-long-tail-of-output',
            'what-streaming-fixes',
            'not-waiting-on-each-tool-call',
        ]),
        apisGroup(failuresMaintenance, [
            'rate-limits-and-retries',
            'retrying-without-doing-it-twice',
            'failures-you-do-not-see',
            'when-the-model-is-retired',
            'an-upgrade-that-regresses',
            'what-an-integration-costs-to-keep',
        ]),
    ],
    ai_workflow: [
        workflowGroup(productivityMeasurement, [
            'the-size-of-the-speed-gain',
            'what-developers-think-they-gained',
            'from-task-gains-to-shipped-work',
            'counting-output-in-telemetry',
            'why-one-measure-is-not-enough',
            'the-team-decides-the-value',
            'who-adopts-the-tool-and-why',
        ]),
        workflowGroup(taskSettingFit, [
            'experts-on-code-they-know',
            'when-the-task-gets-harder',
            'the-tasks-developers-hand-over',
            'completion-or-chat',
            'faster-at-what-you-already-know',
            'what-developers-want-to-delegate',
            'niche-languages-and-other-work',
        ]),
        workflowGroup(learningSkillFormation, [
            'higher-scores-without-more-learning',
            'what-students-keep-afterwards',
            'the-assistant-learners-like-best',
            'how-the-assistant-is-used',
            'structure-around-the-tool',
            'what-learners-think-they-learned',
            'a-human-partner-or-an-ai-partner',
        ]),
        workflowGroup(comprehensionOnboarding, [
            'fast-work-in-code-you-do-not-know',
            'ai-explanations-as-onboarding',
            'explanations-that-do-more',
            'tools-for-a-new-codebase',
            'where-novices-look-with-ai-help',
            'asking-the-ai-instead-of-a-teammate',
            'newcomers-juniors-and-agents',
        ]),
        workflowGroup(workloadReliance, [
            'where-the-time-goes',
            'the-verification-load',
            'what-adds-to-the-load',
            'trust-in-the-assistant',
            'how-ai-code-gets-checked',
            'handing-the-thinking-to-the-ai',
            'confidence-and-critical-thinking',
        ]),
    ],
    ai_code_review: [
        reviewGroup(generatedCodeDefects, [
            'recurring-bug-patterns',
            'invented-and-misused-apis',
            'wrong-answers-that-run',
            'a-different-defect-profile',
            'harder-and-wider-tasks',
            'passing-but-slow',
        ]),
        reviewGroup(verificationTests, [
            'passing-tests-are-not-proof',
            'tests-that-inherit-the-bug',
            'asking-it-to-check-its-own-code',
            'feedback-that-fixes',
            'coverage-is-not-strength',
            'generated-tests-that-do-not-run',
        ]),
        reviewGroup(humanReview, [
            'how-closely-reviewers-look',
            'what-sways-a-reviewer',
            'judging-generated-code',
            'reviewing-agent-pull-requests',
            'repeat-reviewers-and-ownership',
            'who-stays-accountable',
        ]),
        reviewGroup(trustAcceptance, [
            'what-acceptance-measures',
            'explanations-and-summaries',
            'cheaper-to-check',
            'when-a-suggestion-gets-used',
            'setting-up-the-reviewer',
        ]),
        reviewGroup(aiReviewers, [
            'starting-from-an-ai-review',
            'models-judging-code',
            'ai-reviewers-on-real-pull-requests',
            'false-alarms-and-filters',
            'comments-that-lead-to-change',
            'ai-suggestions-against-human-ones',
        ]),
        reviewGroup(pullRequestOutcomes, [
            'who-reviews-agent-pull-requests',
            'why-agent-pull-requests-merge',
            'merged-is-not-correct',
            'pull-requests-that-stall',
            'reverts-and-follow-up-fixes',
            'the-cost-after-merge',
        ]),
    ],
    ai_security: [
        securityGroup(injectionDefenses, ['orders-hidden-in-an-email']),
    ],
};
