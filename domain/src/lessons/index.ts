import type { Lesson } from './lesson.js';
import { groupOfAgents, laterTurnBreaks, toolSelection } from './agentic_coding.js';

export const allLessons: readonly Lesson[] = [toolSelection, laterTurnBreaks, groupOfAgents];
