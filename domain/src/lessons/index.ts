import type { Lesson } from './lesson.js';
import {
    agentLoopCost, groupOfAgents, laterTurnBreaks, toolSelection, whatDrivesAgentResult, whyAgentsFail,
} from './agentic_coding.js';

export const allLessons: readonly Lesson[] = [
    toolSelection, laterTurnBreaks, groupOfAgents, whatDrivesAgentResult, whyAgentsFail, agentLoopCost,
];
