import type { Lesson } from './lesson.js';
import {
    agentLoopCost, agentSaysDone, agentsActUnsafely, auditingAgentBenchmark, benchmarkScoreHides, gamingTheVerifier,
    groupOfAgents, laterTurnBreaks, toolReturnsAndServerClaims, toolSelection, whatDrivesAgentResult, whyAgentsFail,
} from './agentic_coding.js';

export const allLessons: readonly Lesson[] = [
    toolSelection, laterTurnBreaks, groupOfAgents, whatDrivesAgentResult, whyAgentsFail, agentLoopCost,
    toolReturnsAndServerClaims, benchmarkScoreHides, auditingAgentBenchmark, gamingTheVerifier, agentSaysDone,
    agentsActUnsafely,
];
