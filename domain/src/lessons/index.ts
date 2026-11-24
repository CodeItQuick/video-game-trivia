import type { Lesson } from './lesson.js';
import {
    agentLoopCost, agentMemoryKeeps, agentSaysDone, agentsActUnsafely, auditingAgentBenchmark, benchmarkScoreHides,
    enforceDoNotAsk, gamingTheVerifier, groupOfAgents, laterTurnBreaks, monitorsAndConfinement, rulesFadeInSession,
    toolReturnsAndServerClaims, toolSelection, whatApprovalCovers, whatDrivesAgentResult, whatRuleFileDoes, whyAgentsFail,
    howAgentsUseSkills, stepByStepOrAllAtOnce, whoCatchesMisalignment, checkingPlanSteppingIn, recoveringDriftedRun,
    parallelAgentsOneRepo, whatOrchestrationCosts, teamOfAgentsHelps,
} from './agentic_coding.js';
import {
    askingModernModelToReason, canTrainingMakeFaithful, samplingManyChains, statedReasonRealReason, whatInsideChainMatters,
    whenChainOfThoughtHelps, readingModelReasoning, howMuchFormatMovesModel, sameRequestDifferentWords,
    whatSensitivityDoesToScore, makingPromptLessFragile, wordingStructureThatHelp, choosingFewShotExamples,
    whatExamplesTeach, howManyExamples, howManyRulesPromptHolds, specificNotSameAsLong, promptsForCode,
    whatExpertPersonaDoes, whenPersonaHurts, personaWordingSimulatedPeople, politenessAndTone, emotionTipsThreats,
    pressureAndAuthority, lostAcrossTurns, instructionsFadeOverTurns, feedbackTopicsStaleRequirements,
    agentDriftLongRuns, retrievalHandoffsBranches, promptingTechniquesAge, promptsDoNotTravel,
    modelUpgradeBreaksPrompts, promptingOrFineTuning, machineWrittenPrompts, goodAtPrompting,
} from './prompting.js';
import {
    quiz745Lessons, quiz746Lessons, quiz747Lessons, quiz748Lessons,
    quiz749Lessons, quiz750Lessons, quiz751Lessons, quiz752Lessons,
} from './llm_evaluation.js';
import { quiz753Lessons, quiz754Lessons, quiz755Lessons, quiz756Lessons, quiz757Lessons, quiz758Lessons, quiz759Lessons, quiz760Lessons, quiz761Lessons, quiz762Lessons } from './llm_fundamentals.js';
import {
    quiz766Lessons, quiz767Lessons, quiz768Lessons, quiz769Lessons, quiz770Lessons, quiz771Lessons, quiz772Lessons,
    quiz773Lessons, quiz774Lessons, quiz775Lessons, quiz776Lessons, quiz777Lessons, quiz778Lessons,
} from './context_retrieval.js';
import { quiz783Lessons, quiz784Lessons, quiz785Lessons, quiz786Lessons, quiz787Lessons, quiz788Lessons, quiz789Lessons, quiz790Lessons, quiz791Lessons } from './vibe_coding.js';
import { quiz797Lessons, quiz798Lessons, quiz799Lessons, quiz800Lessons, quiz801Lessons, quiz802Lessons, quiz803Lessons, quiz804Lessons, quiz805Lessons, quiz806Lessons, quiz807Lessons, quiz808Lessons } from './agent_specs.js';
import { quiz811Lessons, quiz812Lessons, quiz813Lessons, quiz814Lessons, quiz815Lessons, quiz816Lessons, quiz817Lessons, quiz818Lessons, quiz819Lessons, quiz820Lessons, quiz821Lessons, quiz822Lessons, quiz823Lessons, quiz824Lessons } from './llm_apis.js';
import { quiz828Lessons, quiz839Lessons } from './ai_workflow.js';

export const allLessons: readonly Lesson[] = [
    toolSelection, laterTurnBreaks, groupOfAgents, whatDrivesAgentResult, whyAgentsFail, agentLoopCost,
    toolReturnsAndServerClaims, benchmarkScoreHides, auditingAgentBenchmark, gamingTheVerifier, agentSaysDone,
    agentsActUnsafely, enforceDoNotAsk, monitorsAndConfinement, whatApprovalCovers, whatRuleFileDoes,
    rulesFadeInSession, agentMemoryKeeps, howAgentsUseSkills, stepByStepOrAllAtOnce, whoCatchesMisalignment,
    checkingPlanSteppingIn, recoveringDriftedRun, parallelAgentsOneRepo, whatOrchestrationCosts, teamOfAgentsHelps,
    whenChainOfThoughtHelps, askingModernModelToReason, whatInsideChainMatters, samplingManyChains,
    statedReasonRealReason, canTrainingMakeFaithful, readingModelReasoning, howMuchFormatMovesModel,
    sameRequestDifferentWords, whatSensitivityDoesToScore, makingPromptLessFragile, wordingStructureThatHelp,
    choosingFewShotExamples, whatExamplesTeach, howManyExamples, howManyRulesPromptHolds, specificNotSameAsLong,
    promptsForCode, whatExpertPersonaDoes, whenPersonaHurts, personaWordingSimulatedPeople, politenessAndTone,
    emotionTipsThreats, pressureAndAuthority, lostAcrossTurns, instructionsFadeOverTurns,
    feedbackTopicsStaleRequirements, agentDriftLongRuns, retrievalHandoffsBranches, promptingTechniquesAge,
    promptsDoNotTravel, modelUpgradeBreaksPrompts, promptingOrFineTuning, machineWrittenPrompts, goodAtPrompting,
    ...quiz745Lessons, ...quiz746Lessons, ...quiz747Lessons, ...quiz748Lessons,
    ...quiz749Lessons, ...quiz750Lessons, ...quiz751Lessons, ...quiz752Lessons,
    ...quiz753Lessons, ...quiz754Lessons, ...quiz755Lessons, ...quiz756Lessons, ...quiz757Lessons, ...quiz758Lessons, ...quiz759Lessons, ...quiz760Lessons, ...quiz761Lessons, ...quiz762Lessons,
    ...quiz766Lessons, ...quiz767Lessons, ...quiz768Lessons, ...quiz769Lessons, ...quiz770Lessons, ...quiz771Lessons, ...quiz772Lessons,
    ...quiz773Lessons, ...quiz774Lessons, ...quiz775Lessons, ...quiz776Lessons, ...quiz777Lessons, ...quiz778Lessons,
    ...quiz783Lessons,
    ...quiz784Lessons,
    ...quiz785Lessons,
    ...quiz786Lessons,
    ...quiz787Lessons,
    ...quiz788Lessons,
    ...quiz789Lessons,
    ...quiz790Lessons,
    ...quiz791Lessons,
    ...quiz797Lessons,
    ...quiz798Lessons,
    ...quiz799Lessons,
    ...quiz800Lessons,
    ...quiz801Lessons,
    ...quiz802Lessons,
    ...quiz803Lessons,
    ...quiz804Lessons,
    ...quiz805Lessons,
    ...quiz806Lessons,
    ...quiz807Lessons,
    ...quiz808Lessons,
    ...quiz811Lessons,
    ...quiz812Lessons,
    ...quiz813Lessons,
    ...quiz814Lessons,
    ...quiz815Lessons,
    ...quiz816Lessons,
    ...quiz817Lessons,
    ...quiz818Lessons,
    ...quiz819Lessons,
    ...quiz820Lessons,
    ...quiz821Lessons,
    ...quiz822Lessons,
    ...quiz823Lessons,
    ...quiz824Lessons,
    ...quiz828Lessons,
    ...quiz839Lessons,
];
